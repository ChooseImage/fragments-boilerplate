import { Fn, screenSize, step, vec3 } from 'three/tsl'
 
import { screenAspectUV } from '@/tsl/utils/function/screen_aspect_uv'
import { sdBox2d } from '@/tsl/utils/sdf/shapes'

const sketch = Fn(() => {
  const _uv = screenAspectUV(screenSize).toVar()
 
  const finalColor = vec3(0).toVar()
 
  // Add a square and use step to get a flat edge
  const shape = sdBox2d(_uv).toVar()
  shape.assign(step(0.1, shape))
 
  finalColor.addAssign(shape)
 
  return finalColor
})

export default sketch