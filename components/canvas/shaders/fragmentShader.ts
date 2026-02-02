export const fragmentShader = `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec3 uColor1;
  uniform vec3 uColor2;
  uniform vec3 uAccent;
  
  varying vec2 vUv;

  // Grain function
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
  }

  // Simplex 2D noise
  vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
  float snoise(vec2 v){
    const vec4 C = vec4(0.211324865405187, 0.366025403784439,
             -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy) );
    vec2 x0 = v -   i + dot(i, C.xx);
    vec2 i1;
    i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod(i, 289.0);
    vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
    + i.x + vec3(0.0, i1.x, 1.0 ));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
    m = m*m ;
    m = m*m ;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  void main() {
    vec2 uv = vUv;
    vec2 mouse = uMouse * 0.1;
    
    // Slow, handcrafted movement
    float noise = snoise(uv * 1.2 + uTime * 0.03 + mouse);
    float noise2 = snoise(uv * 2.5 - uTime * 0.01 + mouse * 0.5);
    
    // Mix colors with a "Wash" feel
    float mixVal = smoothstep(-0.5, 0.5, noise);
    vec3 color = mix(uColor1, uColor2, mixVal);
    
    // Added depth with secondary noise
    color = mix(color, uAccent, noise2 * 0.2);
    
    // Hand-crafted Grain Texture
    float grain = hash(uv * uTime) * 0.04;
    color += grain;
    
    // Subtle "Paper Stripe" texture
    float stripe = step(0.998, fract(uv.y * 30.0 + noise * 0.02)) * 0.03;
    color += stripe;

    // Soft vignette
    float dist = distance(uv, vec2(0.5));
    color *= 1.05 - dist * 0.4;

    gl_FragColor = vec4(color, 1.0);
  }
`;
