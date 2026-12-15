import React,{useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {ArrowRight,Check} from 'lucide-react';
import {Layout,Link} from './components/Layout';
import {business,solutions,partners} from './data/site';
import {contentRepository,mergeContent} from './services/contentRepository';
import AdminConsole from './admin/AdminConsole';
import Picnico from './components/Picnico';
import './styles.css';
import './home.css';

function usePath(){
  const [path,setPath]=useState(location.pathname);
  useEffect(()=>{
    const handle=()=>setPath(location.pathname);
    addEventListener('popstate',handle);
    return()=>removeEventListener('popstate',handle);
  },[]);
  return path;
}

function usePublishedContent(){
  const [content,setContent]=useState(()=>mergeContent());
  useEffect(()=>{
    let alive=true;
    contentRepository.readPublished().then((saved)=>{
      if(alive) setContent(mergeContent(saved));
    });
    return()=>{alive=false};
  },[]);
  return content;
}

function Hero({page,eyebrow='FIRSTFARM'}){
  return <section className="page-hero" style={page.image?{backgroundImage:`linear-gradient(#143c32d9,#143c32b3),url(${page.image})`,backgroundSize:'cover',backgroundPosition:'center'}:{}}>
    <div>
      <p className="eyebrow">{eyebrow}</p>
      <h1>{page.title.split('\n').map((line,index)=><React.Fragment key={index}>{line}{index<page.title.split('\n').length-1&&<br/>}</React.Fragment>)}</h1>
      <p>{page.description}</p>
    </div>
  </section>;
}

function Home({pages}){
  const h=pages.home;
  return <>
    <section className="home-hero">
      <div className="hero-copy">
        <p className="home-hero-brand">퍼스트팜</p>
        <h1>{h.title.split('\n').map((line,index)=><React.Fragment key={index}>{index===1?<em>{line}</em>:line}{index===0&&<br/>}</React.Fragment>)}</h1>
        <p className="lead">{h.description}</p>
        <div className="actions">
          <Link className="primary" to="/business">{h.button}<ArrowRight size={18}/></Link>
          <Link className="text-btn" to="/solutions">교육 솔루션 살펴보기<ArrowRight size={17}/></Link>
        </div>
      </div>
      <figure className="home-hero-photo">
        <img src={h.image||'/images/greenhouse.webp'} alt={h.image?h.alt:'햇빛이 드는 온실에 자라는 푸른 채소'} fetchPriority="high"/>
        {!h.image&&<figcaption>AI 연출 이미지</figcaption>}
      </figure>
    </section>

    {pages.picnico.visible&&<Picnico page={pages.picnico} teaser/>}

    {pages.about.visible&&<section className="intro wrap">
      <p className="eyebrow">ABOUT FIRSTFARM</p>
      <div className="split">
        <h2>{pages.about.title}</h2>
        <div><p>{pages.about.description}</p><Link className="under-link" to="/about">{pages.about.button}<ArrowRight size={16}/></Link></div>
      </div>
    </section>}

    {pages.business.visible&&<section className="business wrap">
      <p className="eyebrow">BUSINESS AREAS</p>
      <h2>{pages.business.title}</h2>
      <div className="cards cards-four">{business.map((item,index)=><article key={item.slug}><span>0{index+1}</span><h3>{item.title}</h3><p>{item.summary}</p><Link className="under-link" to="/business">자세히 보기<ArrowRight size={15}/></Link></article>)}</div>
    </section>}

    <section className="effects">
      <div className="wrap">
        <p className="eyebrow">CORE STRENGTHS</p>
        <h2>연결된 구조가 <em>가능성을 만듭니다.</em></h2>
        <div className="benefits benefits-four">{['통합 제공','운영 지속성','데이터 축적','현장 맞춤 설계'].map((item,index)=><article key={item}><span>0{index+1}</span><h3>{item}</h3><p>실제 현장에 맞는 구성과 지속 가능한 사용 흐름을 함께 설계합니다.</p><Check/></article>)}</div>
      </div>
    </section>
  </>;
}

function Listing({page,type}){
  const items=type==='business'?business:type==='solutions'?solutions:type==='partnership'?partners:[];
  return <><Hero page={page} eyebrow={page.name}/><section className="wrap section"><div className="cards cards-four">{items.map((item,index)=><article key={item.slug||item.title}><span>0{index+1}</span><h3>{item.title}</h3>{(item.summary||item.text)&&<p>{item.summary||item.text}</p>}{item.items&&<ul>{item.items.map(text=><li key={text}>{text}</li>)}</ul>}{type==='solutions'&&<Link className="under-link" to={`/solutions/${item.slug}`}>자세히 보기<ArrowRight size={15}/></Link>}</article>)}</div></section></>;
}

function InfoPage({page,children}){
  return <><Hero page={page}/><section className="wrap section"><div className="prose">{children}</div></section></>;
}

const solutionPaths=Object.fromEntries(solutions.map(item=>[`/solutions/${item.slug}`,item]));
solutionPaths['/solutions/smart-farm']=solutionPaths['/solutions/hardware'];
solutionPaths['/platform']=solutionPaths['/solutions/platform'];
solutionPaths['/education']=solutionPaths['/solutions/program'];
solutionPaths['/soopdok']=solutionPaths['/solutions/soopdok'];

function PublicSite({path}){
  const content=usePublishedContent();
  const pages=content.pages;
  const solution=Object.hasOwn(solutionPaths,path)?solutionPaths[path]:null;
  const key=solution?'solutions':path==='/'?'home':path.slice(1);
  const page=Object.hasOwn(pages,key)?pages[key]:null;
  const showPicnico=pages.picnico.visible;
  let view;

  if(!page){
    view=<InfoPage page={{title:'페이지를 찾을 수 없어요',description:'주소가 바뀌었거나 없는 페이지입니다.'}}><Link className="under-link" to="/">홈으로 돌아가기<ArrowRight size={16}/></Link></InfoPage>;
  }else if(!page.visible&&key!=='home'){
    view=<Hero page={{title:'공개 준비 중',description:'이 페이지는 현재 공개 준비 중입니다.'}}/>;
  }else if(solution){
    view=<InfoPage page={{title:solution.title,description:solution.text}}><Link className="under-link" to="/solutions">교육 솔루션 전체 보기<ArrowRight size={16}/></Link></InfoPage>;
  }else{
    switch(key){
      case 'home': view=<Home pages={pages}/>; break;
      case 'picnico': view=<Picnico page={page}/>; break;
      case 'about': view=<InfoPage page={page}><h2>퍼스트팜이 하는 일</h2><ul>{business.map(item=><li key={item.slug}><strong>{item.title}</strong> · {item.summary}</li>)}</ul><Link className="under-link" to="/business">사업영역 보기<ArrowRight size={16}/></Link></InfoPage>; break;
      case 'contact': view=<InfoPage page={page}><p>기업 문의를 위한 온라인 접수는 준비 중입니다.</p>{showPicnico&&<Link className="under-link" to="/picnico">피크니코 체험·예약 안내<ArrowRight size={16}/></Link>}</InfoPage>; break;
      case 'projects': view=<InfoPage page={page}><p>현재 공개된 프로젝트가 없습니다.</p></InfoPage>; break;
      case 'news': view=<InfoPage page={page}><p>현재 공개된 소식이 없습니다.</p></InfoPage>; break;
      case 'ir': view=<InfoPage page={page}><p>현재 공개된 IR 자료가 없습니다.</p></InfoPage>; break;
      default: view=<Listing page={page} type={key}/>;
    }
  }
  return <Layout showPicnico={showPicnico}>{view}</Layout>;
}

function App(){
  const path=usePath().replace(/\/+$/,'')||'/';
  return path==='/admin'?<AdminConsole/>:<PublicSite path={path}/>;
}

createRoot(document.getElementById('root')).render(<App/>);
