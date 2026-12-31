import React from 'react';

function Illustration({kind}){
 const common={fill:'none',stroke:'#905866',strokeWidth:2.4,strokeLinecap:'round',strokeLinejoin:'round'};
 return <svg viewBox="0 0 160 130" aria-hidden="true" {...common}>
  <ellipse cx="80" cy="116" rx="53" ry="5" fill="#e8bdcc" stroke="none" opacity=".5"/>
  {kind==='truck'&&<><path d="M23 41h70v58H23z" fill="#f4bdcf"/><path d="M93 61h25l20 22v16H93z" fill="#fff8f3"/><path d="M102 68h13l13 16h-26z" fill="#e4c8d3"/><path d="M18 99h123v9H18z" fill="#905866"/><circle cx="45" cy="107" r="12" fill="#fff8f3"/><circle cx="118" cy="107" r="12" fill="#fff8f3"/><circle cx="45" cy="107" r="4" fill="#905866" stroke="none"/><circle cx="118" cy="107" r="4" fill="#905866" stroke="none"/><path d="M48 65c-9-10-20 2 10 19 29-17 18-29 9-19l-9 8z" fill="#fff8f3"/><path d="M13 55H4m12 13H7m9 13H1"/><path d="M101 30v-9m-5 5h10" stroke="#bd7889"/></>}
  {kind==='parcel'&&<><path d="m35 56 44-22 47 23-45 23z" fill="#fff8f3"/><path d="M35 56v47l46 21V80z" fill="#edacc1"/><path d="m81 80 45-23v47l-45 20z" fill="#f8d4df"/><path d="m61 44 45 23v18l-13 6V74L49 51" fill="#ce88a1"/><path d="m47 90 19 9m-19 0 12 6"/><path d="M81 13v13m-20-7 6 10m33-10-6 10" stroke="#bd7889"/><path d="m119 25 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#fff8f3" stroke="#bd7889"/></>}
  {kind==='bag'&&<><path d="M37 49h84l9 65H29z" fill="#fff8f3"/><path d="M37 49h25l-4 65H29z" fill="#f3bfce"/><path d="M58 57V39c0-29 41-29 41 0v18"/><circle cx="58" cy="57" r="3" fill="#905866"/><circle cx="99" cy="57" r="3" fill="#905866"/><path d="m81 76 3 10 11 1-8 7 2 11-8-6-9 6 3-11-9-7 11-1z" fill="#edacc1"/><path d="m124 27 3 7 7 2-7 2-3 7-2-7-7-2 7-2z" fill="#f3bfce" stroke="#bd7889"/><path d="M24 29v9m-5-5h10" stroke="#bd7889"/></>}
  {kind==='heart'&&<><rect x="43" y="16" width="74" height="105" rx="12" fill="#fff8f3"/><path d="M43 38h74v62H43z" fill="#f8d4df"/><path d="M71 27h18"/><circle cx="80" cy="110" r="3"/><path d="M80 60c-21-21-43 10 0 35 43-25 21-56 0-35z" fill="#d98da9"/><path d="m127 45 3 7 7 2-7 2-3 7-2-7-7-2 7-2z" stroke="#bd7889" fill="#fff8f3"/><path d="M25 74v10m-5-5h10" stroke="#bd7889"/></>}
 </svg>
}
const benefits=[
 {kind:'truck',title:'De aquí a tu puerta',text:'Tus favoritos de belleza, con envíos a todo México.'},
 {kind:'parcel',title:'Un detalle que suma',text:'Envío gratis en tu selección desde $999.'},
 {kind:'bag',title:'Tu beauty destination',text:'Las marcas que te encantan, en un mismo lugar.'},
 {kind:'heart',title:'Encuentra. Guarda. Enamórate.',text:'Crea tu lista de favoritos y vuelve por ellos cuando quieras.'}
];
export default function ShoppingBenefits(){return <section className="shopping-benefits" aria-labelledby="shopping-benefits-title"><div className="shopping-benefits-inner"><div className="shopping-benefits-heading"><span className="eyebrow">DE TU BEAUTY BAG A TU DÍA A DÍA</span><h2 id="shopping-benefits-title">Lo bonito también<br className="benefits-break"/> llega a tu puerta.</h2><p>Tú eliges tus favoritos. Nos encanta acercártelos.</p></div><div className="shopping-benefits-grid">{benefits.map(b=><article key={b.kind}><Illustration kind={b.kind}/><h3>{b.title}</h3><p>{b.text}</p></article>)}</div><span className="benefits-note">Envíos y promoción ilustrativos para esta tienda de demostración.</span></div></section>}
