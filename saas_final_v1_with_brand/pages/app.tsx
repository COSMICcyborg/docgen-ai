import Link from 'next/link'
export default function App(){
  return (<div style={{padding:24,fontFamily:'Inter, sans-serif'}}>
    <h2>App Demo</h2>
    <p>Templates and ChatBuilder are included in the full package.</p>
    <Link href='/'><a>Home</a></Link>
  </div>)
}
