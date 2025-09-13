import Head from 'next/head';

export default function Home() {
  return (
    <>
      <Head><title>Demo Next App</title></Head>
      <main style={{padding: 40, fontFamily: 'sans-serif'}}>
        <h1>Demo Next.js App</h1>
        <p>Deployed via Git → Netlify (auto CI/CD)</p>
      </main>
    </>
  );
}