import React from 'react';
import {ArrowRight, ExternalLink} from 'lucide-react';
import {Link} from './Layout';
import {defaultContent} from '../data/defaultContent';
import './picnico.css';

function getBookingUrl(value) {
  try {
    const url = new URL(value);
    const naverHost = url.hostname.endsWith('.naver.com') || url.hostname === 'naver.me';
    return url.protocol === 'https:' && naverHost ? url.href : '';
  } catch {
    return '';
  }
}

export default function Picnico({page, teaser = false}) {
  const Title = teaser ? 'h2' : 'h1';
  const bookingUrl = getBookingUrl(page.bookingUrl);
  const isMoodImage = page.image === defaultContent.pages.picnico.image;

  return (
    <section className={`picnico ${teaser ? 'picnico-teaser' : 'picnico-page'}`} aria-labelledby="picnico-title">
      <div className="picnico-inner wrap">
        <div className="picnico-copy">
          <p className="picnico-name">피크니코 <span lang="en">Picnico</span></p>
          <Title id="picnico-title">{page.title}</Title>
          <p className="picnico-description">{page.description}</p>
          {teaser ? (
            <Link to="/picnico" className="picnico-action">피크니코 둘러보기 <ArrowRight size={17} aria-hidden="true"/></Link>
          ) : bookingUrl && (
            <a className="picnico-action" href={bookingUrl} target="_blank" rel="noopener noreferrer">
              {page.button || defaultContent.pages.picnico.button} <ExternalLink size={17} aria-hidden="true"/>
            </a>
          )}
        </div>
        {page.image && (
          <figure className="picnico-photo">
            <img src={page.image} alt={page.alt} loading={teaser ? 'lazy' : 'eager'} width="1440" height="960"/>
            {isMoodImage && <figcaption>AI 연출 이미지</figcaption>}
          </figure>
        )}
      </div>
    </section>
  );
}
