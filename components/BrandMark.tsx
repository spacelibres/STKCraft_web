export function BrandMark({compact=false}:{compact?:boolean}) {
const variant=compact?"icon":"horizontal";
return <span className={compact?"vi-mark vi-mark--compact":"vi-mark"}><img className="vi-on-light" src={`/brand/spacelibre/${variant}-light.svg`} alt="spacelibre" width={compact?40:240} height={compact?40:54}/><img className="vi-on-dark" src={`/brand/spacelibre/${variant}-dark.svg`} alt="spacelibre" width={compact?40:240} height={compact?40:54}/></span>;
}
