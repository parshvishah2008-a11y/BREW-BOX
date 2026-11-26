import React, { useEffect, useRef } from 'react';

interface SilkBackgroundProps {
  color?: string;
  sheenColor?: string;
  sheen?: number;
  speed?: number;
  scale?: number;
  noiseIntensity?: number;
  rotation?: number;
  className?: string;
}

function hexToNormalizedRGB(hex: string): [number, number, number] {
  const clean = hex.replace('#', '').trim();
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) {
    return [0.9451, 0.8275, 0.6588]; // #f1d3a8 fallback
  }
  return [r / 255, g / 255, b / 255];
}

const VERTEX_SHADER = `
  attribute vec2 aPosition;
  varying vec2 vUv;
  void main() {
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  varying vec2 vUv;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec3 uColor;
  uniform vec3 uSheenColor;
  uniform float uSheen;
  uniform float uSpeed;
  uniform float uScale;
  uniform float uNoiseIntensity;
  uniform float uRotation;

  const float e = 2.71828182845904523536;

  float noise(vec2 texCoord) {
    float G = e;
    vec2 r = (G * sin(G * texCoord));
    return fract(r.x * r.y * (1.0 + texCoord.x));
  }

  vec2 rotateUvs(vec2 uv, float angle) {
    float c = cos(angle);
    float s = sin(angle);
    mat2 rot = mat2(c, -s, s, c);
    return rot * (uv - 0.5) + 0.5;
  }

  void main() {
    float rnd = noise(gl_FragCoord.xy);
    float aspect = max(uResolution.x / max(uResolution.y, 1.0), 0.001);
    vec2 centeredUv = (vUv - 0.5) * vec2(aspect, 1.0) + 0.5;
    vec2 uv = rotateUvs(centeredUv, uRotation);
    vec2 tex = uv * max(uScale, 0.1);
    float tOffset = uSpeed * uTime;

    tex.y += 0.03 * sin(8.0 * tex.x - tOffset * 0.25);

    float pattern = 0.6 +
      0.4 * sin(
        5.0 * (tex.x + tex.y + cos(3.0 * tex.x + 5.0 * tex.y) + 0.08 * tOffset) +
        sin(20.0 * (tex.x + tex.y - 0.15 * tOffset))
      );

    // Rich satin fold factor and sheen blending matching ReactBits Silk + sheenColor/sheen
    float crest = smoothstep(0.18, 1.0, pattern);
    float fold = 1.0 - crest;
    float sheenAmount = clamp(uSheen, 0.0, 1.0);

    vec3 baseLit = uColor * (0.72 + 0.28 * crest);
    vec3 silkColor = mix(baseLit, uSheenColor, pow(fold, 1.15) * sheenAmount * 0.85);
    silkColor -= (rnd - 0.5) * (0.045 * uNoiseIntensity);

    gl_FragColor = vec4(clamp(silkColor, 0.0, 1.0), 1.0);
  }
`;

export default function SilkBackground({
  color = '#f1d3a8',
  sheenColor = '#000000',
  sheen = 0.6,
  speed = 5,
  scale = 1,
  noiseIntensity = 1.5,
  rotation = 0,
  className = '',
}: SilkBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: true,
      powerPreference: 'default',
    });

    if (!gl) return;

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vertexShader = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fragmentShader = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vertexShader || !fragmentShader) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    gl.useProgram(program);

    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPosition = gl.getAttribLocation(program, 'aPosition');
    gl.enableVertexAttribArray(aPosition);
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

    const uTimeLoc = gl.getUniformLocation(program, 'uTime');
    const uResolutionLoc = gl.getUniformLocation(program, 'uResolution');
    const uColorLoc = gl.getUniformLocation(program, 'uColor');
    const uSheenColorLoc = gl.getUniformLocation(program, 'uSheenColor');
    const uSheenLoc = gl.getUniformLocation(program, 'uSheen');
    const uSpeedLoc = gl.getUniformLocation(program, 'uSpeed');
    const uScaleLoc = gl.getUniformLocation(program, 'uScale');
    const uNoiseIntensityLoc = gl.getUniformLocation(program, 'uNoiseIntensity');
    const uRotationLoc = gl.getUniformLocation(program, 'uRotation');

    const baseRgb = hexToNormalizedRGB(color);
    const sheenRgb = hexToNormalizedRGB(sheenColor);

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.floor(parent.clientWidth * dpr));
      const height = Math.max(1, Math.floor(parent.clientHeight * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    const startTime = performance.now();

    const renderFrame = (now: number) => {
      const elapsed = prefersReducedMotion ? 0 : (now - startTime) * 0.001;

      gl.useProgram(program);
      gl.uniform1f(uTimeLoc, elapsed * 0.55);
      gl.uniform2f(uResolutionLoc, canvas.width, canvas.height);
      gl.uniform3f(uColorLoc, baseRgb[0], baseRgb[1], baseRgb[2]);
      gl.uniform3f(uSheenColorLoc, sheenRgb[0], sheenRgb[1], sheenRgb[2]);
      gl.uniform1f(uSheenLoc, sheen);
      gl.uniform1f(uSpeedLoc, speed);
      gl.uniform1f(uScaleLoc, scale);
      gl.uniform1f(uNoiseIntensityLoc, noiseIntensity);
      gl.uniform1f(uRotationLoc, rotation);

      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      gl.deleteBuffer(positionBuffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
    };
  }, [color, sheenColor, sheen, speed, scale, noiseIntensity, rotation]);

  return (
    <div
      className={`w-full h-full ${className}`}
      style={{
        background: `radial-gradient(circle at 25% 20%, ${color} 0%, #c6a072 55%, #5c4934 100%)`,
      }}
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}
