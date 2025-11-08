import Link from 'next/link'
export default function Home(){
  return (<div style={{padding:40,fontFamily:'Inter, sans-serif'}}>
    <header style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
      <div style={{display:'flex',alignItems:'center',gap:12}}><img src='/logo.svg' style={{width:48}} alt='logo'/><h1>DocGen AI</h1></div>
      <nav><Link href='/app'><a style={{padding:'8px 12px',background:'#0ea5a3',color:'#fff',borderRadius:8}}>Launch App</a></Link></nav>
    </header>
    <main style={{marginTop:40}}>
      <h2>Generate documents in any language instantly.</h2>
      <p>Quick demo included.</p>
    </main>
  </div>)
}
