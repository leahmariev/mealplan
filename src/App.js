
/* eslint-disable */
import { useState, useEffect } from "react";

const SUPABASE_URL = "https://ddcramxyrlbttzvxyzic.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRkY3JhbXh5cmxidHR6dnh5emljIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA5MjUzMzQsImV4cCI6MjA5NjUwMTMzNH0.rpdZnE9I2dF_8ud0T230WVKpwwbjBK7kfgR4pOpth_g";

// Load Supabase JS client from CDN
let supabaseClient = null;
async function getSupabase() {
  if (supabaseClient) return supabaseClient;
  if (!window.__supabaseLib) {
    await new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js";
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }
  supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  return supabaseClient;
}

// REST helper for database operations (PostgREST — works fine with fetch)
async function sb(path, opts={}) {
  const {method="GET",body,token}=opts;
  const headers={"apikey":SUPABASE_ANON_KEY,"Content-Type":"application/json","Prefer":"return=representation"};
  if(token)headers["Authorization"]=`Bearer ${token}`;
  const res=await fetch(`${SUPABASE_URL}${path}`,{method,headers,body:body?JSON.stringify(body):undefined});
  if(res.status===204)return null;
  const data=await res.json();
  if(!res.ok)throw new Error(data.message||data.error_description||JSON.stringify(data));
  return data;
}

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Instrument+Serif:ital@0;1&family=Outfit:wght@300;400;500;600&display=swap');
  :root{--ink:#111010;--ink2:#1C1B1B;--ink3:#242323;--smoke:#3A3838;--ash:#6A6868;--fog:#A09E9E;--ghost:#D6D3D1;--paper:#F5F2EE;--hot:#E8431A;--hot2:#FF6B3D;--amber:#F5A623;--lime:#B8D957;--teal:#2BBFAA;--border:rgba(255,255,255,0.07);}
  *{box-sizing:border-box;margin:0;padding:0;}
  body{font-family:'Outfit',sans-serif;background:var(--ink);color:var(--paper);min-height:100vh;-webkit-font-smoothing:antialiased;}
  .app{max-width:480px;margin:0 auto;min-height:100vh;}
  .auth-wrap{min-height:100vh;display:flex;flex-direction:column;justify-content:center;padding:40px 28px;}
  .auth-logo{font-family:'Syne',sans-serif;font-size:32px;font-weight:800;letter-spacing:-1.5px;margin-bottom:8px;}
  .auth-logo em{font-family:'Instrument Serif',serif;font-style:italic;color:var(--hot2);}
  .auth-sub{font-size:13px;color:var(--ash);margin-bottom:36px;line-height:1.5;}
  .auth-tabs{display:flex;background:var(--ink2);border-radius:12px;padding:4px;margin-bottom:26px;}
  .auth-tab{flex:1;padding:10px;text-align:center;font-family:'Syne',sans-serif;font-size:11px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:var(--ash);cursor:pointer;border-radius:8px;border:none;background:transparent;transition:all 0.15s;}
  .auth-tab.active{background:var(--hot);color:#fff;}
  .auth-field{margin-bottom:14px;}
  .auth-label{font-size:10px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--ash);margin-bottom:5px;display:block;}
  .auth-input{width:100%;background:var(--ink2);border:1px solid var(--smoke);border-radius:12px;padding:13px 15px;font-family:'Outfit',sans-serif;font-size:15px;color:var(--paper);outline:none;transition:border-color 0.15s;}
  .auth-input:focus{border-color:var(--hot2);}
  .auth-btn{width:100%;padding:15px;background:var(--hot);border:none;border-radius:13px;font-family:'Syne',sans-serif;font-size:13px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:#fff;cursor:pointer;margin-top:6px;transition:opacity 0.15s;}
  .auth-btn:hover{opacity:0.85;}
  .auth-btn:disabled{opacity:0.4;cursor:default;}
  .auth-error{background:rgba(232,67,26,0.15);border:1px solid rgba(232,67,26,0.3);border-radius:10px;padding:10px 13px;font-size:12px;color:var(--hot2);margin-top:10px;line-height:1.5;}
  .auth-success{background:rgba(43,191,170,0.15);border:1px solid rgba(43,191,170,0.3);border-radius:10px;padding:10px 13px;font-size:12px;color:var(--teal);margin-top:10px;line-height:1.5;}
  .top-nav{display:flex;background:var(--ink2);border-bottom:1px solid var(--border);position:sticky;top:0;z-index:100;}
  .top-nav-btn{flex:1;padding:12px 3px;font-family:'Syne',sans-serif;font-size:8px;font-weight:800;letter-spacing:0.8px;text-transform:uppercase;color:var(--ash);cursor:pointer;border:none;background:transparent;border-bottom:2px solid transparent;margin-bottom:-1px;transition:all 0.2s;}
  .top-nav-btn.active{color:var(--paper);border-bottom-color:var(--hot);}
  .top-nav-btn:hover:not(.active){color:var(--ghost);}
  .hero{padding:30px 20px 22px;background:var(--ink);position:relative;overflow:hidden;}
  .hero-bg{position:absolute;top:-10px;right:-8px;font-family:'Syne',sans-serif;font-size:90px;font-weight:800;color:rgba(255,255,255,0.025);line-height:1;pointer-events:none;user-select:none;letter-spacing:-4px;}
  .eyebrow{font-size:9px;letter-spacing:3px;text-transform:uppercase;color:var(--hot2);font-weight:600;margin-bottom:7px;}
  .hero h1{font-family:'Syne',sans-serif;font-size:28px;font-weight:800;line-height:1.05;letter-spacing:-1.5px;margin-bottom:7px;}
  .hero h1 em{font-family:'Instrument Serif',serif;font-style:italic;color:var(--hot2);}
  .hero h1 em.amber{color:var(--amber);}
  .hero-sub{font-size:12px;color:var(--ash);line-height:1.5;max-width:300px;margin-bottom:18px;}
  .stats-row{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;}
  .stat-box{background:var(--ink2);border:1px solid var(--border);border-radius:11px;padding:11px 8px;text-align:center;}
  .stat-num{font-family:'Syne',sans-serif;font-size:16px;font-weight:800;letter-spacing:-0.5px;display:block;}
  .stat-num.orange{color:var(--hot2);}.stat-num.lime{color:var(--lime);}.stat-num.teal{color:var(--teal);}
  .stat-label{font-size:8px;letter-spacing:1.5px;text-transform:uppercase;color:var(--ash);margin-top:2px;}
  .sub-tabs{display:flex;overflow-x:auto;-webkit-overflow-scrolling:touch;background:var(--ink2);border-bottom:1px solid var(--border);padding:0 4px;scrollbar-width:none;}
  .sub-tabs::-webkit-scrollbar{display:none;}
  .sub-tab{padding:10px 12px;font-size:10px;font-weight:600;letter-spacing:1px;color:var(--ash);cursor:pointer;white-space:nowrap;border-bottom:2px solid transparent;margin-bottom:-1px;transition:all 0.2s;text-transform:uppercase;background:transparent;border-top:none;border-left:none;border-right:none;}
  .sub-tab.active{color:var(--paper);border-bottom-color:var(--amber);}
  .sub-tab:hover:not(.active){color:var(--ghost);}
  .panel{padding:16px 15px 100px;}
  .sec-title{font-family:'Syne',sans-serif;font-size:19px;font-weight:800;letter-spacing:-0.5px;margin-bottom:3px;}
  .sec-sub{font-size:12px;color:var(--ash);margin-bottom:14px;line-height:1.5;}
  .meal-card{background:var(--ink2);border:1px solid var(--border);border-radius:16px;padding:15px;margin-bottom:10px;position:relative;overflow:hidden;transition:border-color 0.2s;}
  .meal-card.locked{border-color:rgba(245,166,35,0.35);}
  .meal-card.generating{border-color:rgba(43,191,170,0.4);animation:pulse-border 1.4s ease-in-out infinite;}
  @keyframes pulse-border{0%,100%{border-color:rgba(43,191,170,0.4);}50%{border-color:rgba(43,191,170,0.9);}}
  .meal-accent{position:absolute;top:0;right:0;width:65px;height:65px;border-radius:0 16px 0 65px;opacity:0.12;pointer-events:none;}
  .meal-card.breakfast .meal-accent{background:var(--amber);}
  .meal-card.lunch .meal-accent{background:var(--teal);}
  .meal-card.dinner .meal-accent{background:var(--hot);}
  .meal-card.snack .meal-accent{background:var(--lime);}
  .meal-type-row{display:flex;align-items:center;gap:5px;margin-bottom:6px;flex-wrap:wrap;}
  .meal-badge{font-size:8px;font-weight:700;letter-spacing:2px;text-transform:uppercase;padding:3px 8px;border-radius:20px;flex-shrink:0;}
  .meal-card.breakfast .meal-badge{background:rgba(245,166,35,0.18);color:var(--amber);}
  .meal-card.lunch .meal-badge{background:rgba(43,191,170,0.18);color:var(--teal);}
  .meal-card.dinner .meal-badge{background:rgba(232,67,26,0.18);color:var(--hot2);}
  .meal-card.snack .meal-badge{background:rgba(184,217,87,0.18);color:var(--lime);}
  .prep-tag{font-size:8px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:var(--fog);background:rgba(255,255,255,0.06);padding:3px 7px;border-radius:20px;}
  .hc-badge{display:inline-flex;align-items:center;font-size:9px;font-weight:700;padding:2px 7px;border-radius:20px;background:rgba(255,255,255,0.07);color:var(--fog);}
  .hc-badge.partial{background:rgba(245,166,35,0.15);color:var(--amber);}
  .meal-actions{display:flex;gap:4px;margin-left:auto;}
  .meal-action-btn{width:26px;height:26px;border-radius:7px;border:1px solid var(--smoke);background:var(--ink3);color:var(--fog);font-size:12px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all 0.15s;flex-shrink:0;}
  .meal-action-btn:hover{border-color:var(--fog);color:var(--paper);}
  .meal-action-btn.lock-btn.on{background:rgba(245,166,35,0.18);border-color:rgba(245,166,35,0.5);color:var(--amber);}
  .meal-action-btn.fav-btn.on{background:rgba(232,67,26,0.18);border-color:rgba(232,67,26,0.5);color:var(--hot2);}
  .meal-action-btn.regen-btn:hover{border-color:var(--teal);color:var(--teal);}
  .meal-action-btn:disabled{opacity:0.3;cursor:default;}
  .meal-name{font-family:'Instrument Serif',serif;font-size:18px;line-height:1.2;margin-bottom:5px;color:#fff;}
  .flavor-line{font-size:11px;color:var(--hot2);font-weight:600;font-style:italic;margin-bottom:5px;}
  .meal-desc{font-size:12px;color:var(--fog);line-height:1.55;margin-bottom:11px;}
  .chips{display:flex;flex-wrap:wrap;gap:4px;}
  .chip{font-size:9px;font-weight:700;padding:3px 8px;border-radius:20px;}
  .chip-cal{background:rgba(232,67,26,0.15);color:var(--hot2);}
  .chip-prot{background:rgba(184,217,87,0.15);color:var(--lime);}
  .chip-neutral{background:rgba(255,255,255,0.07);color:var(--fog);}
  .generating-shimmer{color:var(--teal);font-size:13px;font-style:italic;padding:10px 0;display:flex;align-items:center;gap:8px;}
  .dot-pulse{display:inline-flex;gap:4px;}
  .dot-pulse span{width:5px;height:5px;border-radius:50%;background:var(--teal);animation:dp 1.2s ease-in-out infinite;}
  .dot-pulse span:nth-child(2){animation-delay:0.2s;}.dot-pulse span:nth-child(3){animation-delay:0.4s;}
  @keyframes dp{0%,80%,100%{opacity:0.2;transform:scale(0.8);}40%{opacity:1;transform:scale(1);}}
  .error-toast{background:rgba(232,67,26,0.15);border:1px solid rgba(232,67,26,0.3);border-radius:9px;padding:8px 11px;font-size:12px;color:var(--hot2);margin-top:7px;line-height:1.5;}
  .recipe-toggle{display:flex;align-items:center;gap:6px;margin-top:11px;padding-top:11px;border-top:1px solid var(--border);cursor:pointer;background:none;border-bottom:none;border-left:none;border-right:none;width:100%;text-align:left;}
  .recipe-toggle-label{font-size:9px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--ash);flex:1;}
  .recipe-toggle-arrow{font-size:9px;color:var(--ash);transition:transform 0.2s;}
  .recipe-toggle-arrow.open{transform:rotate(180deg);}
  .recipe-body{padding-top:12px;}
  .recipe-section-label{font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--amber);margin-bottom:7px;}
  .ingredient-list{list-style:none;margin-bottom:13px;}
  .ingredient-list li{font-size:12px;color:var(--ghost);line-height:1.5;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);display:flex;gap:7px;}
  .step-list{list-style:none;}
  .step-item{display:flex;gap:9px;padding:7px 0;border-bottom:1px solid rgba(255,255,255,0.04);}
  .step-item:last-child{border-bottom:none;}
  .step-num{font-family:'Syne',sans-serif;font-size:11px;font-weight:800;color:var(--hot2);flex-shrink:0;width:17px;padding-top:1px;}
  .step-text{font-size:12px;color:var(--fog);line-height:1.55;}
  .step-text strong{color:var(--ghost);font-weight:600;}
  .recipe-note{font-size:11px;color:var(--ash);font-style:italic;margin-top:9px;padding:8px 10px;background:rgba(255,255,255,0.03);border-radius:9px;border-left:2px solid var(--amber);line-height:1.5;}
  .recipe-ai-btn{margin-top:10px;padding-top:9px;border-top:1px solid var(--border);width:100%;background:none;border-bottom:none;border-left:none;border-right:none;display:flex;align-items:center;gap:7px;cursor:pointer;font-size:12px;color:var(--teal);font-weight:600;}
  .recipe-ai-btn:disabled{opacity:0.4;cursor:default;}
  .dinner-card{background:var(--ink2);border:1px solid var(--border);border-radius:16px;padding:13px 15px;margin-bottom:9px;transition:border-color 0.2s;}
  .dinner-card.locked{border-color:rgba(245,166,35,0.35);}
  .dinner-card.generating{border-color:rgba(43,191,170,0.4);animation:pulse-border 1.4s ease-in-out infinite;}
  .dinner-inner{display:flex;gap:11px;align-items:flex-start;}
  .day-col{text-align:center;min-width:32px;}
  .day-abbr{font-family:'Syne',sans-serif;font-size:11px;font-weight:800;color:var(--hot2);display:block;letter-spacing:1px;}
  .vbar{width:1px;background:rgba(255,255,255,0.07);align-self:stretch;min-height:45px;}
  .dinner-body{flex:1;min-width:0;}
  .dinner-top-row{display:flex;align-items:flex-start;gap:5px;margin-bottom:3px;}
  .dinner-name{font-family:'Instrument Serif',serif;font-size:16px;color:#fff;line-height:1.2;flex:1;}
  .dinner-flavor{font-size:10px;color:var(--hot2);font-style:italic;font-weight:600;margin-bottom:4px;}
  .dinner-desc{font-size:11px;color:var(--ash);line-height:1.45;margin-bottom:6px;}
  .dtags{display:flex;gap:4px;flex-wrap:wrap;}
  .dtag{font-size:8px;font-weight:700;padding:2px 7px;border-radius:20px;text-transform:uppercase;}
  .dtag-f{background:rgba(232,67,26,0.15);color:var(--hot2);}
  .dtag-t{background:rgba(43,191,170,0.15);color:var(--teal);}
  .dtag-b{background:rgba(184,217,87,0.15);color:var(--lime);}
  .dtag-s{background:rgba(255,255,255,0.08);color:var(--fog);}
  .totals-grid{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:7px;}
  .total-box{background:var(--ink2);border:1px solid var(--border);border-radius:12px;padding:11px 13px;}
  .total-label{font-size:8px;letter-spacing:2px;text-transform:uppercase;color:var(--ash);margin-bottom:3px;}
  .total-num{font-family:'Syne',sans-serif;font-size:22px;font-weight:800;letter-spacing:-1px;}
  .total-num.orange{color:var(--hot2);}.total-num.lime-c{color:var(--lime);}.total-num.white{color:var(--ghost);}
  .budget-stripe{background:linear-gradient(135deg,var(--hot) 0%,#C43010 100%);border-radius:14px;padding:13px 16px;margin-bottom:16px;display:flex;align-items:center;gap:11px;}
  .budget-icon{font-size:24px;}
  .budget-num{font-family:'Syne',sans-serif;font-size:22px;font-weight:800;letter-spacing:-1px;color:#fff;}
  .budget-sub{font-size:10px;color:rgba(255,255,255,0.75);margin-top:1px;}
  .g-section{margin-bottom:16px;}
  .g-heading{font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--amber);padding-bottom:6px;border-bottom:1px solid rgba(255,255,255,0.07);margin-bottom:8px;}
  .g-grid{display:grid;grid-template-columns:1fr 1fr;gap:3px 8px;}
  .g-item{display:flex;align-items:center;gap:6px;padding:5px 0;cursor:pointer;}
  .g-box{width:15px;height:15px;border-radius:4px;border:1.5px solid var(--smoke);flex-shrink:0;position:relative;transition:all 0.15s;}
  .g-box.done{background:var(--teal);border-color:var(--teal);}
  .g-label{font-size:11px;color:var(--ghost);line-height:1.3;}
  .g-item.done .g-label{text-decoration:line-through;color:var(--smoke);}
  .pantry-item{display:flex;align-items:center;gap:9px;padding:9px 0;border-bottom:1px solid var(--border);}
  .pantry-item:last-child{border-bottom:none;}
  .pantry-name{flex:1;font-size:13px;color:var(--ghost);font-weight:500;}
  .pantry-qty{font-size:11px;color:var(--ash);}
  .pantry-remove{width:22px;height:22px;border-radius:6px;border:1px solid var(--smoke);background:transparent;color:var(--smoke);font-size:13px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all 0.15s;}
  .pantry-remove:hover{border-color:var(--hot2);color:var(--hot2);}
  .pantry-input-row{display:flex;gap:7px;margin-bottom:14px;}
  .pantry-input{flex:1;background:var(--ink2);border:1px solid var(--smoke);border-radius:9px;padding:9px 11px;font-family:'Outfit',sans-serif;font-size:13px;color:var(--paper);outline:none;transition:border-color 0.15s;}
  .pantry-input:focus{border-color:var(--hot2);}
  .pantry-add-btn{padding:9px 14px;background:var(--hot);border:none;border-radius:9px;font-family:'Syne',sans-serif;font-size:10px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:#fff;cursor:pointer;white-space:nowrap;transition:opacity 0.15s;}
  .pantry-add-btn:hover{opacity:0.85;}
  .pantry-in-grocery{background:rgba(245,166,35,0.08);border:1px solid rgba(245,166,35,0.2);border-radius:10px;padding:8px 12px;font-size:11px;color:var(--amber);margin-bottom:13px;line-height:1.5;}
  .history-card{background:var(--ink2);border:1px solid var(--border);border-radius:13px;padding:13px 15px;margin-bottom:7px;}
  .history-week{font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ash);margin-bottom:4px;}
  .history-name{font-family:'Instrument Serif',serif;font-size:16px;color:#fff;margin-bottom:3px;}
  .star-row{display:flex;gap:3px;margin-top:7px;align-items:center;}
  .star{font-size:16px;cursor:pointer;transition:transform 0.1s;color:var(--smoke);line-height:1;}
  .star.on{color:var(--amber);}
  .star:hover{transform:scale(1.2);}
  .fav-card{background:var(--ink2);border:1px solid var(--border);border-radius:13px;padding:13px 15px;margin-bottom:7px;display:flex;align-items:flex-start;gap:9px;}
  .fav-body{flex:1;}
  .fav-name{font-family:'Instrument Serif',serif;font-size:15px;color:#fff;margin-bottom:2px;}
  .fav-type{font-size:9px;color:var(--ash);text-transform:uppercase;letter-spacing:1px;}
  .fav-use-btn{padding:6px 11px;background:rgba(232,67,26,0.15);border:1px solid rgba(232,67,26,0.3);border-radius:7px;font-family:'Syne',sans-serif;font-size:9px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:var(--hot2);cursor:pointer;white-space:nowrap;transition:all 0.15s;flex-shrink:0;}
  .fav-use-btn:hover{background:rgba(232,67,26,0.25);}
  .timeline{position:relative;padding-left:24px;}
  .timeline::before{content:'';position:absolute;left:6px;top:6px;bottom:6px;width:2px;background:linear-gradient(to bottom,var(--hot),var(--amber),var(--teal),var(--lime));border-radius:2px;opacity:0.4;}
  .tl-item{position:relative;margin-bottom:16px;}
  .tl-dot{position:absolute;left:-20px;top:4px;width:10px;height:10px;border-radius:50%;border:2px solid var(--hot2);background:var(--ink);}
  .tl-day{font-family:'Syne',sans-serif;font-size:9px;font-weight:800;letter-spacing:2px;text-transform:uppercase;margin-bottom:3px;}
  .tl-day.orange{color:var(--hot2);}.tl-day.gold{color:var(--amber);}.tl-day.teal{color:var(--teal);}.tl-day.lime{color:var(--lime);}
  .tl-title{font-family:'Instrument Serif',serif;font-size:15px;color:#fff;margin-bottom:2px;}
  .tl-body{font-size:12px;color:var(--fog);line-height:1.5;}
  .progress-wrap{margin-bottom:16px;}
  .progress-label{display:flex;justify-content:space-between;font-size:11px;color:var(--ash);margin-bottom:5px;}
  .progress-bar{height:5px;background:var(--ink3);border-radius:10px;overflow:hidden;}
  .progress-fill{height:100%;background:linear-gradient(90deg,var(--teal),var(--lime));border-radius:10px;transition:width 0.4s ease;}
  .check-item{display:flex;align-items:flex-start;gap:10px;padding:10px 0;border-bottom:1px solid var(--border);cursor:pointer;}
  .check-item:last-child{border-bottom:none;}
  .check-box{width:20px;height:20px;border-radius:5px;border:2px solid var(--smoke);flex-shrink:0;margin-top:1px;position:relative;transition:all 0.15s;}
  .check-box.done{background:var(--teal);border-color:var(--teal);}
  .check-name{font-size:13px;font-weight:600;color:var(--ghost);line-height:1.3;}
  .check-detail{font-size:11px;color:var(--ash);margin-top:2px;line-height:1.4;}
  .check-item.done .check-name{text-decoration:line-through;color:var(--smoke);}
  .check-item.done .check-detail{color:var(--smoke);}
  .time-pill{font-size:8px;font-weight:700;letter-spacing:1px;text-transform:uppercase;padding:2px 7px;border-radius:20px;white-space:nowrap;margin-top:3px;display:inline-block;}
  .time-orange{background:rgba(232,67,26,0.2);color:var(--hot2);}
  .time-teal{background:rgba(43,191,170,0.18);color:var(--teal);}
  .time-lime{background:rgba(184,217,87,0.15);color:var(--lime);}
  .swap-row{display:flex;align-items:center;gap:9px;padding:9px 0;border-bottom:1px solid var(--border);}
  .swap-row:last-child{border-bottom:none;}
  .swap-from{font-size:12px;color:var(--fog);flex:1;}
  .swap-arrow{color:var(--hot2);font-size:13px;flex-shrink:0;}
  .swap-to{font-size:12px;font-weight:600;color:var(--paper);flex:1;text-align:right;}
  .week-badge{display:inline-flex;align-items:center;gap:7px;background:var(--ink2);border:1px solid var(--border);border-radius:28px;padding:5px 11px;margin-bottom:7px;}
  .week-num{font-family:'Syne',sans-serif;font-size:9px;font-weight:800;letter-spacing:1px;text-transform:uppercase;}
  .w1{color:var(--hot2);}.w2{color:var(--amber);}.w3{color:var(--teal);}.w4{color:var(--lime);}
  .week-focus{font-size:11px;color:var(--ash);}
  .month-card{background:var(--ink2);border:1px solid var(--border);border-radius:13px;padding:13px 15px;margin-bottom:9px;}
  .month-card-title{font-family:'Instrument Serif',serif;font-size:15px;color:#fff;margin-bottom:3px;}
  .month-card-body{font-size:12px;color:var(--fog);line-height:1.5;}
  .accent-card{border-radius:16px;padding:15px 17px;margin-bottom:10px;}
  .accent-card.fire{background:var(--hot);}
  .accent-card.gold{background:linear-gradient(135deg,#3A2A00,#2A1E00);border:1px solid rgba(245,166,35,0.25);}
  .accent-card.teal-card{background:linear-gradient(135deg,#0D2926,#081F1D);border:1px solid rgba(43,191,170,0.2);}
  .accent-card .a-label{font-size:9px;letter-spacing:2px;text-transform:uppercase;font-weight:700;margin-bottom:5px;}
  .accent-card .a-title{font-family:'Instrument Serif',serif;font-size:17px;color:#fff;margin-bottom:4px;line-height:1.2;}
  .accent-card .a-body{font-size:12px;color:rgba(255,255,255,0.8);line-height:1.6;}
  .card{background:var(--ink2);border:1px solid var(--border);border-radius:16px;padding:15px 17px;margin-bottom:9px;}
  .card-label{font-size:8px;font-weight:700;letter-spacing:2px;text-transform:uppercase;margin-bottom:5px;}
  .card-title{font-family:'Instrument Serif',serif;font-size:17px;color:#fff;margin-bottom:4px;line-height:1.2;}
  .card-body{font-size:12px;color:var(--fog);line-height:1.6;}
  .tip-card{border-radius:16px;padding:15px;margin-bottom:9px;}
  .tip-card.dark{background:var(--ink2);border:1px solid var(--border);}
  .tip-card.accent{background:var(--hot);}
  .tip-card.accent2{background:linear-gradient(135deg,#3A2A00,#2A1E00);border:1px solid rgba(245,166,35,0.25);}
  .tip-emoji{font-size:18px;margin-bottom:5px;display:block;}
  .tip-title{font-family:'Syne',sans-serif;font-size:13px;font-weight:800;letter-spacing:-0.3px;margin-bottom:4px;color:#fff;}
  .tip-body{font-size:12px;line-height:1.55;color:rgba(255,255,255,0.7);}
  .tip-card.accent .tip-body{color:rgba(255,255,255,0.85);}
  .divider{height:1px;background:var(--border);margin:16px 0;}
  .filter-pill-row{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:4px;}
  .filter-pill{padding:6px 12px;border-radius:28px;border:1.5px solid var(--smoke);background:transparent;font-family:'Outfit',sans-serif;font-size:12px;font-weight:600;color:var(--ash);cursor:pointer;transition:all 0.15s;white-space:nowrap;}
  .filter-pill:hover{border-color:var(--fog);color:var(--ghost);}
  .filter-pill.on{background:rgba(43,191,170,0.15);border-color:rgba(43,191,170,0.5);color:var(--teal);}
  .settings-section{margin-bottom:22px;}
  .settings-section-title{font-family:'Syne',sans-serif;font-size:11px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:var(--ash);margin-bottom:9px;padding-bottom:6px;border-bottom:1px solid var(--border);}
  .setting-row{background:var(--ink2);border:1px solid var(--border);border-radius:12px;padding:12px 14px;margin-bottom:6px;display:flex;align-items:center;justify-content:space-between;gap:10px;}
  .setting-label-wrap{flex:1;}
  .setting-label{font-size:13px;font-weight:600;color:var(--paper);margin-bottom:2px;}
  .setting-hint{font-size:10px;color:var(--ash);line-height:1.4;}
  .setting-input-wrap{display:flex;align-items:center;gap:5px;}
  .setting-input{background:var(--ink3);border:1px solid var(--smoke);border-radius:9px;padding:7px 10px;font-family:'Syne',sans-serif;font-size:16px;font-weight:800;color:var(--paper);width:80px;text-align:center;outline:none;transition:border-color 0.15s;}
  .setting-input:focus{border-color:var(--hot2);}
  .setting-input.wide{width:100%;font-size:13px;font-family:'Outfit',sans-serif;font-weight:400;text-align:left;}
  .setting-unit{font-size:10px;color:var(--ash);font-weight:600;letter-spacing:1px;text-transform:uppercase;}
  .settings-save-btn{width:100%;padding:14px;background:var(--hot);border:none;border-radius:12px;font-family:'Syne',sans-serif;font-size:13px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:#fff;cursor:pointer;transition:opacity 0.15s;margin-top:5px;}
  .settings-save-btn:hover{opacity:0.85;}
  .settings-save-btn:disabled{opacity:0.4;cursor:default;}
  .settings-saved{text-align:center;font-size:11px;color:var(--teal);font-weight:600;letter-spacing:1px;text-transform:uppercase;margin-top:7px;height:15px;transition:opacity 0.3s;}
  .preview-card{background:linear-gradient(135deg,#1a1010,#111010);border:1px solid rgba(232,67,26,0.2);border-radius:16px;padding:15px;margin-bottom:16px;}
  .preview-title{font-size:9px;letter-spacing:2px;text-transform:uppercase;color:var(--hot2);font-weight:700;margin-bottom:9px;}
  .preview-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;}
  .preview-val{font-family:'Syne',sans-serif;font-size:19px;font-weight:800;letter-spacing:-0.5px;}
  .preview-key{font-size:9px;color:var(--ash);letter-spacing:1px;text-transform:uppercase;margin-top:1px;}
  .stepper{display:flex;align-items:center;}
  .stepper-btn{width:28px;height:28px;border-radius:7px;background:var(--ink3);border:1px solid var(--smoke);color:var(--paper);font-size:16px;font-weight:700;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background 0.15s;line-height:1;}
  .stepper-btn:hover{background:var(--smoke);}
  .stepper-btn:disabled{opacity:0.3;cursor:default;}
  .stepper-val{font-family:'Syne',sans-serif;font-size:16px;font-weight:800;color:var(--paper);width:32px;text-align:center;}
  .api-key-row{background:var(--ink2);border:1px solid var(--border);border-radius:12px;padding:12px 14px;margin-bottom:6px;}
  .api-key-status{display:flex;align-items:center;gap:5px;font-size:11px;margin-top:6px;}
  .api-dot{width:6px;height:6px;border-radius:50%;flex-shrink:0;}
  .api-dot.set{background:var(--teal);}.api-dot.unset{background:var(--smoke);}
  .signout-btn{width:100%;padding:12px;background:transparent;border:1px solid var(--smoke);border-radius:12px;font-family:'Syne',sans-serif;font-size:11px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:var(--ash);cursor:pointer;transition:all 0.15s;margin-top:5px;}
  .signout-btn:hover{border-color:var(--fog);color:var(--ghost);}
  .loading-screen{min-height:100vh;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:12px;}
  .loading-logo{font-family:'Syne',sans-serif;font-size:26px;font-weight:800;letter-spacing:-1px;color:var(--paper);}
  .loading-logo em{font-family:'Instrument Serif',serif;font-style:italic;color:var(--hot2);}
`;

const DIETARY_FILTERS=[{id:"dairy-free",label:"Dairy-Free"},{id:"gluten-free",label:"Gluten-Free"},{id:"no-fish",label:"No Fish"},{id:"vegetarian",label:"Vegetarian"},{id:"vegan",label:"Vegan"}];
const DEFAULT_SETTINGS={calories:1800,protein:120,familySize:4,weeklyBudget:92,headcount:{breakfast:4,snack:4,lunch:4,dinner:4},occurrences:{breakfast:5,snack:5,lunch:5,dinner:7},dietaryFilters:[],activeSwaps:{breakfast:"bf-default",lunch:"lu-default"},apiKey:""};

const DEFAULT_RECIPES={
  breakfast:{ingredients:["1/2 cup thick-rolled oats","1/2 cup whole milk","1/2 cup plain Greek yogurt","1 tbsp natural peanut butter","1 tsp honey","1/4 tsp cinnamon","Pinch of salt","1/2 banana, sliced (add in the morning)"],steps:[{n:1,text:"Add oats, milk, Greek yogurt, peanut butter, honey, cinnamon, and salt to a mason jar."},{n:2,text:"Stir until fully combined and creamy."},{n:3,text:"<strong>Seal and refrigerate overnight.</strong> Prep all 5 jars Sunday."},{n:4,text:"In the morning, give it a stir. <strong>Top with sliced banana</strong> and a drizzle of honey."}],note:"Make all 5 jars Sunday in under 10 minutes."},
  snack1:{ingredients:["10 large eggs (for the week)","Everything bagel seasoning","Hot sauce of choice"],steps:[{n:1,text:"Bring water to a <strong>full rolling boil.</strong> Lower eggs in gently."},{n:2,text:"Cook exactly <strong>7 minutes.</strong>"},{n:3,text:"Transfer immediately to an <strong>ice bath.</strong> Let sit 5 minutes."},{n:4,text:"<strong>Peel all 10</strong> and store in water in the fridge. Keeps 5 days."}],note:"The ice bath is non-negotiable for jammy yolks."},
  lunch:{ingredients:["1.5 lbs chicken breasts","1 chipotle pepper in adobo + 2 tbsp adobo sauce","2 tbsp olive oil","1 tsp cumin","1 tsp garlic powder","Salt","2 cups dry jasmine rice","Juice and zest of 1 lime","Large handful of fresh cilantro","2 cans black beans, drained","1 cup frozen corn, thawed","Pico de gallo","1-2 ripe avocados","Greek yogurt crema: 1/2 cup yogurt + lime juice + cumin + salt"],steps:[{n:1,text:"<strong>Marinate chicken:</strong> Blend chipotle, adobo sauce, olive oil, cumin, garlic powder, and salt. Coat chicken. Marinate 15-30 min."},{n:2,text:"<strong>Cook rice:</strong> Combine with water, salt, and lime zest. Boil, reduce, cover 18 min. Fluff. Add cilantro and lime juice."},{n:3,text:"<strong>Roast chicken:</strong> 425F for 22-25 min until 165F internal. Rest 5 min, then slice."},{n:4,text:"<strong>Make crema:</strong> Stir together yogurt, lime juice, cumin, and salt."},{n:5,text:"<strong>Assemble 5 bowls:</strong> Rice, chicken, black beans, and corn. Keep pico and avocado separate."}],note:"Quick pico: dice 3 tomatoes, 1/2 white onion, 1 jalapeno, cilantro. Lime juice + salt. Keeps 4 days."},
  snack2:{ingredients:["1/2 cup full-fat cottage cheese","1-2 tbsp crushed walnuts","1-2 tsp honey","Flaky sea salt"],steps:[{n:1,text:"Add cottage cheese to a <strong>small blender.</strong> Blend 30-60 seconds until smooth."},{n:2,text:"Transfer to a bowl."},{n:3,text:"Top with <strong>walnuts, honey, and flaky salt.</strong>"}],note:"Don't skip the blender -- unblended cottage cheese has a totally different texture."},
  mon:{ingredients:["4-6 boneless chicken thighs","4 tbsp butter","4 cloves garlic, minced","Fresh thyme or rosemary","Salt and pepper","2 lbs Russet potatoes","1/4 cup warm milk","2 tbsp butter (for mash)"],steps:[{n:1,text:"<strong>Dry the chicken:</strong> Pat completely dry. Season aggressively with salt and pepper."},{n:2,text:"Heat cast iron over <strong>medium-high until very hot.</strong> Add oil. Place chicken presentation-side down. Press flat. <strong>Don't move it for 8-10 min.</strong>"},{n:3,text:"Flip. Cook another 5-7 min until 165F. Rest on a plate."},{n:4,text:"Melt butter in same pan. Add garlic and herbs, 60 sec. <strong>Pour over resting chicken.</strong>"},{n:5,text:"<strong>Mash:</strong> Boil cubed potatoes. Drain. Mash with butter and warm milk."}],note:"The skin gets crispy because you press it against a screaming-hot pan without moving it."},
  tue:{ingredients:["2 lbs beef chuck roast, large chunks","2-3 dried ancho or guajillo chiles","1 can diced tomatoes","4 cloves garlic","1 tsp cumin","1 tsp dried oregano","2 cups broth","Salt","Corn tortillas","Shredded mozzarella","White onion, cilantro, lime"],steps:[{n:1,text:"<strong>Rehydrate chiles:</strong> Soak in boiling water 10 min. Drain."},{n:2,text:"<strong>Blend sauce:</strong> Chiles, tomatoes, garlic, cumin, oregano, and salt."},{n:3,text:"<strong>Sear beef:</strong> Brown on all sides."},{n:4,text:"Slow cooker: beef + sauce + broth. <strong>LOW 8 hrs or HIGH 4-5 hrs.</strong> Shred."},{n:5,text:"Reserve braising broth for dipping."},{n:6,text:"<strong>To serve:</strong> Dip tortilla in broth. Into hot skillet with beef and cheese. Fold and press. Cook 2-3 min until crispy."}],note:"Start in the morning -- it shreds itself by dinnertime."},
  wed:{ingredients:["1.5 lbs ground turkey","8oz soba or udon noodles","3 tbsp natural peanut butter","2 tbsp soy sauce or tamari","1 tbsp sriracha","1 tbsp sesame oil","1 tbsp rice vinegar","1 tsp fresh ginger, grated","2 tsp honey","2 cloves garlic, minced","1 cup shredded carrots","3 scallions, sliced","Lime wedges"],steps:[{n:1,text:"<strong>Make sauce:</strong> Whisk peanut butter, soy sauce, sriracha, sesame oil, rice vinegar, ginger, honey, garlic. Add 2-3 tbsp warm water."},{n:2,text:"Cook noodles. <strong>Rinse with cold water</strong> after draining."},{n:3,text:"<strong>Brown turkey</strong> over high heat. Season with salt."},{n:4,text:"Add noodles and sauce. Toss. Add carrots and half the scallions. Toss 1-2 min."}],note:"Rinsing the noodles prevents sticking and helps them absorb the sauce."},
  thu:{ingredients:["1.5 lbs lean ground beef (80/20)","Salt and pepper","4 brioche burger buns","4 slices American cheese","Dill pickles","1 medium onion, thinly sliced","Special sauce: 3 tbsp mayo, 1 tbsp ketchup, 1 tsp yellow mustard, 1 tsp pickle juice","Oven fries: 3 Russet potatoes, olive oil, salt, garlic powder, paprika"],steps:[{n:1,text:"<strong>Fries first:</strong> 425F. Cut potatoes into fries, toss with oil and seasonings. Roast 30-35 min, flip once."},{n:2,text:"<strong>Special sauce:</strong> Mix all ingredients. Refrigerate."},{n:3,text:"<strong>Caramelize onions:</strong> Medium-low 15-20 min until deep golden."},{n:4,text:"Divide beef into 8 loose balls. Do not compress yet."},{n:5,text:"Heat cast iron until <strong>smoking.</strong> Add a ball. <strong>Smash flat immediately.</strong> Season. Cook 90 sec."},{n:6,text:"Flip once. Add cheese. Cook 45 sec. Serve 2 per bun."}],note:"The smash must be immediate -- you're going for lacy, crispy edges."},
  fri:{ingredients:["4 salmon fillets (6oz each)","3 tbsp honey","2 tbsp soy sauce","1-2 tbsp sriracha","1 tbsp rice vinegar","2 cloves garlic, minced","2 large heads broccoli, cut into florets","2 tbsp olive oil","Salt and pepper","Jasmine rice to serve"],steps:[{n:1,text:"Preheat oven to <strong>425F.</strong> Line sheet pan with foil."},{n:2,text:"<strong>Glaze:</strong> Whisk honey, soy sauce, sriracha, rice vinegar, garlic. Reserve 2 tbsp."},{n:3,text:"Toss broccoli with olive oil, salt, and pepper. Spread across half the pan."},{n:4,text:"Place salmon skin-side down. <strong>Brush generously with glaze.</strong>"},{n:5,text:"<strong>Roast 12-15 min.</strong> At 10 min, brush salmon again."}],note:"Don't skip the foil -- the honey glaze will burn on a bare pan."},
  sat:{ingredients:["1 pkg chicken sausage, sliced","2 cans white beans, drained","1/2 cup sun-dried tomatoes in oil","3 cups baby spinach","4 cloves garlic, minced","1/2 cup heavy cream","1/2 cup chicken broth","1/4 cup Parmesan","1 tsp Italian seasoning","Red pepper flakes","Crusty bread"],steps:[{n:1,text:"<strong>Brown sausage</strong> until golden. Remove and set aside."},{n:2,text:"Add garlic and tomatoes. Cook 1-2 min."},{n:3,text:"Pour in broth and cream. Stir in seasoning. <strong>Simmer 3-4 min.</strong>"},{n:4,text:"Add white beans. Cook 2 min."},{n:5,text:"Return sausage. Add spinach until wilted. Stir in Parmesan."}],note:"Don't rush the sausage browning -- those caramelized bits build the entire sauce flavor."},
  sun:{ingredients:["1.5 lbs lean ground beef","2 medium sweet potatoes, peeled and diced","2 cans kidney or black beans, drained","1 can fire-roasted diced tomatoes","1 white onion, diced","4 cloves garlic, minced","1 jalapeno, diced","2 tsp smoked paprika","1 tsp chipotle powder","1 tsp cumin","1 oz dark chocolate (70%+)","1 cup broth","Toppings: shredded cheddar, jalapenos, Greek yogurt, green onions"],steps:[{n:1,text:"<strong>Brown ground beef.</strong> Drain excess fat."},{n:2,text:"Add onion and jalapeno. Cook 4-5 min. Add garlic, cook 1 min."},{n:3,text:"Stir in paprika, chipotle, and cumin. Cook 1 min."},{n:4,text:"Add tomatoes, beans, sweet potato, and broth."},{n:5,text:"<strong>Add dark chocolate.</strong> Stir until melted."},{n:6,text:"Bring to a boil, reduce to low. <strong>Simmer uncovered 25-30 min</strong> until sweet potatoes are tender."}],note:"This chili freezes perfectly for 3 months. The dark chocolate is the secret weapon."},
};

const DEFAULT_MEALS=[
  {id:"breakfast",type:"breakfast",label:"Breakfast",prepTag:"Prep Sunday",name:"Peanut Butter Banana Overnight Oats",flavor:'"Tastes like dessert, hits like a protein shake"',desc:"Thick-rolled oats soaked in whole milk overnight with natural PB, sliced banana, honey, and cinnamon. Prep 5 mason jars Sunday night.",cal:460,prot:29,carbs:54,fat:13},
  {id:"snack1",type:"snack",label:"Snack",name:"Soft-Boiled Eggs with Everything Bagel Seasoning",flavor:'"Jammy yolk. Way better than hard-boiled."',desc:"2 soft-boiled eggs (7 min) with everything bagel seasoning and hot sauce. Batch-cook 10 on Sunday.",cal:160,prot:13,carbs:1,fat:11},
  {id:"lunch",type:"lunch",label:"Lunch",prepTag:"Prep Sunday",name:"Chipotle-Style Chicken Rice Bowl",flavor:'"Your $15 Chipotle order -- made at home, even better"',desc:"Cilantro-lime rice topped with smoky chipotle-marinated chicken breast, black beans, roasted corn, pico de gallo, sliced avocado, and Greek yogurt crema.",cal:540,prot:44,carbs:55,fat:14},
  {id:"snack2",type:"snack",label:"Snack",name:"Whipped Cottage Cheese with Honey & Walnuts",flavor:'"Blend it once and you\'ll never eat it plain again"',desc:"Blend cottage cheese until silky smooth. Top with crushed walnuts, honey, and flaky salt.",cal:210,prot:16,carbs:12,fat:10},
  {id:"dinner-placeholder",type:"dinner",label:"Dinner",name:"Rotates Nightly -- See Dinner Tab",flavor:'"7 dinners your family will ask for again"',desc:"Each dinner averages 430-470 cal with 22-28g protein. Think crispy chicken, smash burgers, birria-style beef, spicy noodles.",cal:450,prot:24,carbs:38,fat:16},
];
const BASE_TOTAL={cal:1820,prot:126,carbs:160,fat:64};
const DEFAULT_DINNERS=[
  {id:"mon",day:"MON",name:"Crispy Smashed Chicken with Garlic Butter",flavor:'"Shatteringly crispy skin, juicy inside"',desc:"Chicken thighs pressed flat and pan-fried until golden, finished in garlic-herb butter. Served over mashed potatoes.",tags:[["f","Family"],["t","30 min"],["b","Budget"]]},
  {id:"tue",day:"TUE",name:"Birria-Style Beef Tacos",flavor:'"Crispy, cheesy, dipped in consomme"',desc:"Slow-cooker beef chuck with dried chiles. Crisped in a skillet with melted cheese on corn tortillas.",tags:[["f","Family"],["s","Slow Cooker"],["b","Budget"]]},
  {id:"wed",day:"WED",name:"Spicy Peanut Noodles with Ground Turkey",flavor:'"Slurpy, saucy, spicy -- better than takeout"',desc:"Soba noodles tossed in a spicy peanut-ginger-soy sauce with seasoned ground turkey, shredded carrots, and lime.",tags:[["f","Family"],["t","20 min"]]},
  {id:"thu",day:"THU",name:"Smash Burgers with Special Sauce",flavor:'"Crispy-edged, juicy, lacy -- a proper smash burger"',desc:"Lean ground beef smashed thin on a screaming-hot cast iron, topped with American cheese, caramelized onions, and pickles.",tags:[["f","Family"],["t","25 min"]]},
  {id:"fri",day:"FRI",name:"Sheet Pan Honey Sriracha Salmon",flavor:'"Sweet, sticky, spicy glaze"',desc:"Salmon fillets with honey-sriracha-soy glaze, roasted alongside broccoli until charred. Served over jasmine rice.",tags:[["f","Family"],["t","30 min"]]},
  {id:"sat",day:"SAT",name:"Creamy Tuscan White Bean & Sausage Skillet",flavor:'"Rich, silky, restaurant-worthy -- one skillet"',desc:"Sliced chicken sausage with white beans, sun-dried tomatoes, baby spinach, and a light cream + parmesan sauce.",tags:[["f","Family"],["t","25 min"],["b","Budget"]]},
  {id:"sun",day:"SUN",name:"Smoky Beef & Sweet Potato Chili",flavor:'"Deep, smoky, thick -- the chili people ask for"',desc:"Lean ground beef with sweet potato chunks, two kinds of beans, fire-roasted tomatoes, smoked paprika, chipotle, and dark chocolate.",tags:[["f","Family"],["s","Batch Cook"],["b","Budget"]]},
];
const GROCERY={
  "Proteins":[["Chicken breasts","3 lbs","lunch"],["Chicken thighs, boneless","2 lbs","dinner"],["Ground turkey","1.5 lbs","dinner"],["Lean ground beef","2 lbs","dinner"],["Beef chuck roast","2 lbs","dinner"],["Salmon fillets","4","dinner"],["Chicken sausage","1 pkg","dinner"],["Greek yogurt, plain","2 large","breakfast"],["Cottage cheese","1 large tub","snack"],["Eggs","18-count","snack"],["American cheese slices","1 pkg","dinner"],["Parmesan","1 block",null],["Shredded cheddar","1 bag","dinner"]],
  "Produce":[["Broccoli","2 large heads","dinner"],["Sweet potatoes","4","dinner"],["Baby spinach","1 large bag","dinner"],["Shredded carrots","1 bag","dinner"],["Tomatoes (for pico)","4","lunch"],["Jalapenos","4-5","dinner"],["Cilantro","2 bunches","lunch"],["Limes","6","lunch"],["White onion","2","lunch"],["Scallions","1 bunch","dinner"],["Garlic","2 heads",null],["Avocados","5","lunch"],["Bananas","1 bunch","breakfast"],["Russet potatoes","2 lbs","dinner"]],
  "Grains, Cans & Pantry":[["Rolled oats","large tub","breakfast"],["Jasmine rice","2 lb bag","lunch"],["Soba or udon noodles","2 pkgs","dinner"],["Corn tortillas","2 pkgs","dinner"],["Brioche burger buns","8-pk","dinner"],["Crusty bread loaf","1","dinner"],["Black beans, canned","3 cans","lunch"],["White beans, canned","2 cans","dinner"],["Fire-roasted tomatoes","2 cans","dinner"],["Corn, frozen","1 bag","lunch"],["Sun-dried tomatoes","1 jar",null],["Chicken broth, low-sodium","1 carton",null],["Whole milk","1 gallon","breakfast"],["Heavy cream","1 small carton",null],["Natural peanut butter","1 jar","breakfast"]],
  "Sauces & Spices":[["Sriracha","1 bottle",null],["Soy sauce or tamari","1 bottle",null],["Chipotle in adobo","1 can",null],["Dried ancho or guajillo chiles","1 pkg",null],["Smoked paprika","1 jar",null],["Cumin, ground","1 jar",null],["Honey","1 bottle",null],["Everything bagel seasoning","1 jar",null],["Dark chocolate","1 bar",null],["Pickles","1 jar",null],["Olive oil + butter","on hand",null],["Walnuts","1 small bag","snack"],["Fresh ginger","1 knob",null]],
};
const CHECKLIST_ITEMS=[
  {name:"Preheat oven to 425F",detail:"Do this first -- it'll be ready by the time you need it.",time:"0 min",timeClass:"time-orange"},
  {name:"Marinate chipotle chicken breasts",detail:"Blend 1 chipotle pepper + 2 tbsp adobo sauce + olive oil + cumin + garlic powder + salt. Coat chicken.",time:"5 min active",timeClass:"time-orange"},
  {name:"Start rice on the stovetop",detail:"2 cups jasmine rice + water + salt + lime zest. Bring to boil, reduce, cover. Stir in cilantro at end.",time:"5 min active, 18 min hands-off",timeClass:"time-teal"},
  {name:"Roast chicken in oven",detail:"Sheet pan at 425F for 22-25 min. Set a timer.",time:"2 min active, 25 min hands-off",timeClass:"time-teal"},
  {name:"Soft-boil 10 eggs",detail:"Boil water, lower eggs in gently, 7 minutes exactly, then ice bath. Peel all 10.",time:"15 min total",timeClass:"time-orange"},
  {name:"Make pico de gallo",detail:"Dice 3 tomatoes, 1/2 white onion, 1 jalapeno, cilantro. Lime juice + salt. Keeps 4 days.",time:"8 min",timeClass:"time-orange"},
  {name:"Portion overnight oat jars",detail:"Per jar: 1/2 cup oats + 1/2 cup milk + 1/2 cup Greek yogurt + 1 tbsp PB + 1 tsp honey + cinnamon.",time:"10 min for all 5",timeClass:"time-lime"},
  {name:"Slice chicken, assemble lunch bowls",detail:"Slice rested chicken. Into 5 containers: rice, chicken, black beans, corn. Keep pico + avocado separate.",time:"10 min",timeClass:"time-orange"},
  {name:"Start birria beef in slow cooker",detail:"Sear beef chuck, add rehydrated chiles + garlic + cumin + tomatoes + broth. Slow cooker on LOW.",time:"10 min active, hands-off all day",timeClass:"time-teal"},
  {name:"Whip a batch of yogurt crema",detail:"1/2 cup Greek yogurt + juice of 1 lime + 1/2 tsp cumin + pinch of salt. Into a squeeze bottle.",time:"3 min",timeClass:"time-lime"},
];
const BREAKFAST_SWAPS=[
  {id:"bf-default",label:"Default",sublabel:"PB + Banana",isDefault:true,desc:"Peanut butter, sliced banana, honey, cinnamon on oats.",groceryRemove:[],groceryAdd:[],prepNote:"Portion oat jars Sunday: 1/2 cup oats + 1/2 cup milk + 1/2 cup Greek yogurt + 1 tbsp PB + 1 tsp honey + cinnamon."},
  {id:"bf-almond",label:"Almond Butter + Raspberries",sublabel:"Nutty and tart",desc:"Swap PB for almond butter, top with fresh raspberries and honey.",groceryRemove:["Natural peanut butter"],groceryAdd:[["Almond butter","1 jar","breakfast"],["Raspberries, fresh or frozen","1 pint","breakfast"]],prepNote:"Portion oat jars Sunday: 1/2 cup oats + 1/2 cup milk + 1/2 cup Greek yogurt + 1 tbsp almond butter + 1 tsp honey. Add raspberries fresh each morning."},
  {id:"bf-nutella",label:"Nutella + Strawberries + Granola",sublabel:"Feels like dessert",desc:"Swap PB for Nutella, top with sliced strawberries and granola for crunch.",groceryRemove:["Natural peanut butter","Bananas"],groceryAdd:[["Nutella","1 jar","breakfast"],["Strawberries","1 lb","breakfast"],["Granola","1 bag","breakfast"]],prepNote:"Portion oat jars Sunday: 1/2 cup oats + 1/2 cup milk + 1/2 cup Greek yogurt + 1 tbsp Nutella. Top with sliced strawberries and granola each morning."},
  {id:"bf-blueberry",label:"Honey + Blueberries + Lemon Zest",sublabel:"Bright and fresh",desc:"Skip the PB, double the honey, add blueberries and lemon zest.",groceryRemove:["Natural peanut butter","Bananas"],groceryAdd:[["Blueberries, fresh or frozen","1 pint","breakfast"],["Lemons","2","breakfast"]],prepNote:"Portion oat jars: 1/2 cup oats + 1/2 cup milk + 1/2 cup Greek yogurt + 2 tsp honey + zest of 1/4 lemon. Add blueberries each morning."},
  {id:"bf-coconut",label:"Coconut Milk Base",sublabel:"Tropical week",desc:"Swap whole milk for coconut milk. Add toasted coconut flakes and pineapple.",groceryRemove:["Whole milk","Bananas"],groceryAdd:[["Coconut milk, full-fat canned","3 cans","breakfast"],["Toasted coconut flakes","1 bag","breakfast"],["Pineapple chunks","1","breakfast"]],prepNote:"Portion oat jars: 1/2 cup oats + 1/2 cup coconut milk + 1/2 cup Greek yogurt + 1 tbsp PB + 1 tsp honey. Top with coconut flakes and pineapple."},
];
const LUNCH_SWAPS=[
  {id:"lu-default",label:"Default",sublabel:"Chipotle Chicken",isDefault:true,desc:"Smoky chipotle-marinated chicken breast over cilantro-lime rice.",groceryRemove:[],groceryAdd:[],prepNote:"Marinate and roast chicken breasts Sunday. Assemble 5 bowls with rice, chicken, black beans, corn."},
  {id:"lu-teriyaki",label:"Teriyaki Chicken + Edamame",sublabel:"Sweet and umami",desc:"Swap chipotle marinade for teriyaki glaze. Add edamame for extra protein.",groceryRemove:["Chipotle in adobo"],groceryAdd:[["Teriyaki sauce","1 bottle","lunch"],["Edamame, frozen shelled","1 bag","lunch"]],prepNote:"Marinate chicken in teriyaki sauce Sunday (30 min). Roast at 425F for 22-25 min. Bowls with rice, chicken, edamame, and corn."},
  {id:"lu-lemon-herb",label:"Lemon-Herb Chicken + Feta",sublabel:"Light and Mediterranean",desc:"Swap chipotle for lemon, garlic, and herbs. Top with crumbled feta and sliced cucumber.",groceryRemove:["Chipotle in adobo","Avocados"],groceryAdd:[["Lemons","4","lunch"],["Feta cheese","1 block","lunch"],["English cucumber","1","lunch"],["Dried oregano","1 jar","lunch"]],prepNote:"Marinate chicken: olive oil + lemon juice + garlic + oregano + salt. Roast 425F 22-25 min. Bowls with rice, chicken, cucumber, feta."},
  {id:"lu-quinoa",label:"Quinoa Base",sublabel:"+8g protein",desc:"Swap cilantro-lime rice for quinoa. Keep everything else the same.",groceryRemove:["Jasmine rice"],groceryAdd:[["Quinoa","2 lb bag","lunch"]],prepNote:"Cook quinoa Sunday: 1 cup quinoa + 2 cups water + salt. Bring to boil, reduce, cover 15 min. Fluff. Add lime juice and cilantro."},
  {id:"lu-shrimp",label:"Shrimp Instead of Chicken",sublabel:"Lighter protein",desc:"Swap chicken breasts for shrimp. Same marinade, much faster cook.",groceryRemove:["Chicken breasts"],groceryAdd:[["Large shrimp, peeled and deveined","1.5 lbs","lunch"]],prepNote:"Toss shrimp in chipotle marinade. Cook in a hot skillet 2-3 min per side. Note: shrimp keeps 3 days max -- prep again mid-week."},
];

function applyRatio(str,ratio){
  const m=str.match(/^([\d.]+(?:-[\d.]+)?)\s*(.*)$/);
  if(!m)return str;
  const[,num,rest]=m;
  if(num.includes("-")){const[lo,hi]=num.split("-").map(Number);return`${Math.round(lo*ratio*10)/10}-${Math.round(hi*ratio*10)/10} ${rest}`.trim();}
  return`${Math.round(parseFloat(num)*ratio*10)/10} ${rest}`.trim();
}
function scaleQty(baseQty,mealType,settings){
  if(!mealType)return baseQty;
  const hc=(settings.headcount?.[mealType]??settings.familySize)/4;
  const baseOcc={breakfast:5,snack:5,lunch:5,dinner:7}[mealType]??5;
  const occ=(settings.occurrences?.[mealType]??baseOcc)/baseOcc;
  return applyRatio(baseQty,hc*occ);
}
function filterLabel(filters){return filters.map(f=>DIETARY_FILTERS.find(d=>d.id===f)?.label||f).join(", ");}
function weekStart(){const d=new Date();const day=d.getDay();const diff=d.getDate()-day+(day===0?-6:1);d.setDate(diff);return d.toISOString().split("T")[0];}

const FALLBACK_KEY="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";
async function callClaude(prompt,apiKey){
  const key=apiKey||FALLBACK_KEY;
  const res=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json","x-api-key":key,"anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1000,messages:[{role:"user",content:prompt}]})});
  const data=await res.json();
  if(data.error)throw new Error(data.error.message);
  const text=data.content?.find(b=>b.type==="text")?.text||"";
  return text.replace(/```json|```/g,"").trim();
}
async function aiRegenMeal({meal,allMeals,allDinners,settings,apiKey}){
  const filters=settings.dietaryFilters||[];
  const existing=[...allMeals.map(m=>m.name),...allDinners.map(d=>d.name)].filter(n=>n!==meal.name).join(", ");
  return JSON.parse(await callClaude(`Generate a replacement ${meal.label} meal as JSON. ${filters.length?`Dietary constraints (STRICT): ${filterLabel(filters)}`:"No constraints."} Target: ~${Math.round(meal.cal*(settings.calories/1800))} cal, ~${Math.round(meal.prot*(settings.calories/1800))}g protein. Do not duplicate: ${existing}. Bold flavors, meal-prep friendly. Respond ONLY with JSON: {"name":"...","flavor":"...","desc":"...","cal":0,"prot":0,"carbs":0,"fat":0}`,apiKey));
}
async function aiRegenDinner({dinner,allDinners,settings,apiKey}){
  const filters=settings.dietaryFilters||[];
  const existing=allDinners.filter(d=>d.id!==dinner.id).map(d=>d.name).join(", ");
  return JSON.parse(await callClaude(`Generate a replacement dinner for ${dinner.day} as JSON. ${filters.length?`Dietary constraints (STRICT): ${filterLabel(filters)}`:"No constraints."} Family: ${settings.headcount?.dinner??settings.familySize}. Budget-conscious. Do not duplicate: ${existing}. Weeknight-feasible, bold flavors. Respond ONLY with JSON: {"name":"...","flavor":"...","desc":"...","tags":[["f","Family"],["t","30 min"]]}`,apiKey));
}
async function aiGetRecipe({name,desc,type,settings,apiKey}){
  const filters=settings.dietaryFilters||[];
  const servings=settings.headcount?.[type]??settings.familySize;
  return JSON.parse(await callClaude(`Write a detailed home-cook recipe for: "${name}". Description: ${desc}. Servings: ${servings}. ${filters.length?`Dietary constraints: ${filterLabel(filters)}`:""}. Be specific with quantities, temperatures, timing. Respond ONLY with JSON: {"ingredients":["quantity + ingredient"...],"steps":[{"n":1,"text":"step with <strong> for key actions"}...],"note":"one practical tip"}`,apiKey));
}

function RecipeSection({mealId,mealName,mealDesc,mealType,hasDefault,settings,apiKey}){
  const[open,setOpen]=useState(false);
  const[recipe,setRecipe]=useState(null);
  const[loading,setLoading]=useState(false);
  const[error,setError]=useState(null);
  const defaultRecipe=DEFAULT_RECIPES[mealId]||null;
  const r=recipe||(hasDefault?defaultRecipe:null);
  async function fetchAi(){
    if(!apiKey&&!FALLBACK_KEY){setError("No API key configured.");return;}
    setLoading(true);setError(null);
    try{const res=await aiGetRecipe({name:mealName,desc:mealDesc,type:mealType,settings,apiKey});setRecipe(res);}
    catch(e){setError("Couldn't generate recipe -- check your API key and try again.");}
    finally{setLoading(false);}
  }
  function handleToggle(){setOpen(o=>!o);if(!open&&!hasDefault&&!recipe&&!loading)fetchAi();}
  return(
    <div>
      <button className="recipe-toggle" onClick={handleToggle}>
        <span className="recipe-toggle-label">Recipe and Instructions</span>
        <span className={`recipe-toggle-arrow${open?" open":""}`}>v</span>
      </button>
      {open&&(
        <div className="recipe-body">
          {loading&&<div className="generating-shimmer"><div className="dot-pulse"><span/><span/><span/></div>Generating recipe...</div>}
          {error&&<div className="error-toast">{error}</div>}
          {r&&!loading&&(
            <>
              <div className="recipe-section-label">Ingredients</div>
              <ul className="ingredient-list">{r.ingredients.map((ing,i)=> <li key={i}><span style={{color:"var(--hot2)",flexShrink:0}}>-</span>{ing}</li>)}</ul>
              <div className="recipe-section-label">Method</div>
              <ol className="step-list">{r.steps.map((step,i)=><li key={i} className="step-item"><span className="step-num">{step.n||i+1}</span><span className="step-text" dangerouslySetInnerHTML={{__html:step.text}}/></li>)}</ol>
              {r.note&&<div className="recipe-note">Tip: {r.note}</div>}
              {hasDefault&&<button className="recipe-ai-btn" onClick={fetchAi} disabled={loading}>Regenerate recipe with AI</button>}
            </>
          )}
          {!r&&!loading&&!error&&<button className="recipe-ai-btn" onClick={fetchAi}>Generate recipe with AI</button>}
        </div>
      )}
    </div>
  );
}

export default function App(){
  const[session,setSession]=useState(null);
  const[authLoading,setAuthLoading]=useState(true);
  const[authTab,setAuthTab]=useState("signin");
  const[authEmail,setAuthEmail]=useState("");
  const[authPassword,setAuthPassword]=useState("");
  const[authError,setAuthError]=useState("");
  const[authSuccess,setAuthSuccess]=useState("");
  const[authBusy,setAuthBusy]=useState(false);
  const[topTab,setTopTab]=useState("meal");
  const[mealTab,setMealTab]=useState("daily");
  const[historyTab,setHistoryTab]=useState("history-list");
  const[systemTab,setSystemTab]=useState("rhythm");
  const[settings,setSettings]=useState(DEFAULT_SETTINGS);
  const[draftSettings,setDraftSettings]=useState(DEFAULT_SETTINGS);
  const[savedFlash,setSavedFlash]=useState(false);
  const[savingSettings,setSavingSettings]=useState(false);
  const[mealOverrides,setMealOverrides]=useState({});
  const[dinnerOverrides,setDinnerOverrides]=useState({});
  const[lockedMeals,setLockedMeals]=useState({});
  const[generating,setGenerating]=useState({});
  const[genErrors,setGenErrors]=useState({});
  const[checkedGrocery,setCheckedGrocery]=useState({});
  const[checkedPrep,setCheckedPrep]=useState({});
  const[activeSwaps,setActiveSwaps]=useState({breakfast:"bf-default",lunch:"lu-default"});
  const[pantry,setPantry]=useState([]);
  const[pantryInput,setPantryInput]=useState("");
  const[pantryQtyInput,setPantryQtyInput]=useState("");
  const[history,setHistory]=useState([]);
  const[favorites,setFavorites]=useState([]);
  const[dataLoading,setDataLoading]=useState(false);

  useEffect(()=>{
    const stored=localStorage.getItem("sb_session");
    if(stored){try{setSession(JSON.parse(stored));}catch{}}
    setAuthLoading(false);
  },[]);

  useEffect(()=>{
    if(session?.access_token)loadUserData(session.access_token,session.user.id);
  },[session?.user?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  async function loadUserData(token,userId){
    setDataLoading(true);
    try{
      const[profileRes,overridesRes,locksRes,pantryRes,historyRes,favsRes]=await Promise.all([
        sb(`/rest/v1/profiles?id=eq.${userId}&select=*`,{token}),
        sb(`/rest/v1/meal_overrides?user_id=eq.${userId}&select=*`,{token}),
        sb(`/rest/v1/locked_meals?user_id=eq.${userId}&select=*`,{token}),
        sb(`/rest/v1/pantry?user_id=eq.${userId}&select=*&order=created_at.desc`,{token}),
        sb(`/rest/v1/meal_history?user_id=eq.${userId}&select=*&order=week_start.desc&limit=50`,{token}),
        sb(`/rest/v1/favorites?user_id=eq.${userId}&select=*&order=created_at.desc`,{token}),
      ]);
      if(profileRes&&profileRes.length>0){
        const p=profileRes[0];
        const s={
          calories:p.calories,protein:p.protein,familySize:p.family_size,
          weeklyBudget:p.weekly_budget,headcount:p.headcount,
          occurrences:p.occurrences||DEFAULT_SETTINGS.occurrences,
          dietaryFilters:p.dietary_filters||[],
          activeSwaps:p.active_swaps||{breakfast:"bf-default",lunch:"lu-default"},
          apiKey:localStorage.getItem("meal_apikey")||"",
        };
        setSettings(s);setDraftSettings({...s});
        setActiveSwaps(p.active_swaps||{breakfast:"bf-default",lunch:"lu-default"});
      }
      if(overridesRes){
        const om={};const dm={};
        overridesRes.forEach(r=>{
          const obj={name:r.name,flavor:r.flavor,desc:r.description,cal:r.cal,prot:r.prot,carbs:r.carbs,fat:r.fat,tags:r.tags};
          if(DEFAULT_DINNERS.find(d=>d.id===r.meal_id))dm[r.meal_id]=obj;else om[r.meal_id]=obj;
        });
        setMealOverrides(om);setDinnerOverrides(dm);
      }
      if(locksRes){const lm={};locksRes.forEach(r=>{lm[r.meal_id]=true;});setLockedMeals(lm);}
      if(pantryRes)setPantry(pantryRes);
      if(historyRes)setHistory(historyRes);
      if(favsRes)setFavorites(favsRes);
    }catch(e){console.error("Load error:",e);}
    setDataLoading(false);
  }

  async function handleSignIn(){
    setAuthBusy(true);setAuthError("");
    try{
      const client=await getSupabase();
      const{data,error}=await client.auth.signInWithPassword({email:authEmail,password:authPassword});
      if(error)throw new Error(error.message);
      const sessionObj={access_token:data.session.access_token,refresh_token:data.session.refresh_token,user:data.user};
      localStorage.setItem("sb_session",JSON.stringify(sessionObj));
      setSession(sessionObj);
    }catch(e){setAuthError(e.message);}
    setAuthBusy(false);
  }
  async function handleSignUp(){
    setAuthBusy(true);setAuthError("");setAuthSuccess("");
    try{
      const client=await getSupabase();
      const{error}=await client.auth.signUp({email:authEmail,password:authPassword});
      if(error)throw new Error(error.message);
      setAuthSuccess("Account created! Check your email to confirm, then sign in. (Or turn off email confirmation in Supabase Auth settings to skip this.)");
      setAuthTab("signin");
    }catch(e){setAuthError(e.message);}
    setAuthBusy(false);
  }
  function handleSignOut(){
    localStorage.removeItem("sb_session");
    setSession(null);setMealOverrides({});setDinnerOverrides({});
    setLockedMeals({});setPantry([]);setHistory([]);setFavorites([]);
    setSettings(DEFAULT_SETTINGS);setDraftSettings(DEFAULT_SETTINGS);
  }

  const meals=DEFAULT_MEALS.map(m=>mealOverrides[m.id]?{...m,...mealOverrides[m.id]}:m);
  const dinners=DEFAULT_DINNERS.map(d=>dinnerOverrides[d.id]?{...d,...dinnerOverrides[d.id]}:d);
  const calRatio=settings.calories/1800;
  const dinnerOccRatio=(settings.occurrences?.dinner??7)/7;
  const dinnerHcRatio=(settings.headcount?.dinner??settings.familySize)/4;
  const scaledBudget=Math.round(settings.weeklyBudget*dinnerHcRatio*dinnerOccRatio);
  function hcFor(t){return settings.headcount?.[t]??settings.familySize;}
  function occFor(t){return settings.occurrences?.[t]??{breakfast:5,snack:5,lunch:5,dinner:7}[t]??5;}
  function scaledMeal(m){return{...m,cal:Math.round(m.cal*calRatio),prot:Math.round(m.prot*calRatio),carbs:Math.round(m.carbs*calRatio),fat:Math.round(m.fat*calRatio)};}
  const scaledTotal={cal:Math.round(BASE_TOTAL.cal*calRatio),prot:Math.round(BASE_TOTAL.prot*calRatio),carbs:Math.round(BASE_TOTAL.carbs*calRatio),fat:Math.round(BASE_TOTAL.fat*calRatio)};
  const prepDone=Object.values(checkedPrep).filter(Boolean).length;
  const prepPct=Math.round(prepDone/CHECKLIST_ITEMS.length*100);
  const activeBfSwap=BREAKFAST_SWAPS.find(s=>s.id===activeSwaps.breakfast)||BREAKFAST_SWAPS[0];
  const activeLuSwap=LUNCH_SWAPS.find(s=>s.id===activeSwaps.lunch)||LUNCH_SWAPS[0];
  const pantrySet=new Set(pantry.map(p=>p.ingredient.toLowerCase()));

  function getEffectiveGrocery(){
    const removeSet=new Set([...activeBfSwap.groceryRemove,...activeLuSwap.groceryRemove]);
    const addItems=[...activeBfSwap.groceryAdd,...activeLuSwap.groceryAdd];
    const result={};
    for(const[section,items]of Object.entries(GROCERY)){
      result[section]=items.filter(([label])=>!removeSet.has(label));
    }
    for(const[label,qty,mealType]of addItems){
      const freshWords=["raspberries","strawberries","blueberries","cucumber","lemon","pineapple"];
      const isFresh=freshWords.some(w=>label.toLowerCase().includes(w));
      const targetSection=isFresh?"Produce":"Sauces & Spices";
      if(!result[targetSection])result[targetSection]=[];
      result[targetSection].push([label,qty,mealType,true]);
    }
    return result;
  }
  const effectiveGrocery=getEffectiveGrocery();
  const pantryMatches=Object.values(effectiveGrocery).flat().filter(([label])=>pantrySet.has(label.toLowerCase())).map(([label])=>label);

  function updateDraftHC(type,val){setDraftSettings(s=>({...s,headcount:{...s.headcount,[type]:Math.max(1,Math.min(s.familySize,val))}}));}
  function updateDraftOcc(type,val,max){setDraftSettings(s=>({...s,occurrences:{...(s.occurrences||{}),[type]:Math.max(0,Math.min(max,val))}}));}
  function toggleDraftFilter(id){setDraftSettings(s=>({...s,dietaryFilters:(s.dietaryFilters||[]).includes(id)?s.dietaryFilters.filter(f=>f!==id):[...(s.dietaryFilters||[]),id]}));}

  async function saveSettings(){
    if(!session)return;
    setSavingSettings(true);
    try{
      const payload={
        id:session.user.id,calories:draftSettings.calories,protein:draftSettings.protein,
        family_size:draftSettings.familySize,weekly_budget:draftSettings.weeklyBudget,
        headcount:draftSettings.headcount,occurrences:draftSettings.occurrences||DEFAULT_SETTINGS.occurrences,
        dietary_filters:draftSettings.dietaryFilters||[],
        active_swaps:activeSwaps,updated_at:new Date().toISOString(),
      };
      await sb(`/rest/v1/profiles`,{method:"POST",body:payload,token:session.access_token});
      if(draftSettings.apiKey)localStorage.setItem("meal_apikey",draftSettings.apiKey);
      setSettings({...draftSettings});
      setSavedFlash(true);setTimeout(()=>setSavedFlash(false),2200);
    }catch(e){console.error("Save error:",e);}
    setSavingSettings(false);
  }

  async function toggleLock(id){
    if(!session)return;
    const isLocked=!!lockedMeals[id];
    if(isLocked){
      await sb(`/rest/v1/locked_meals?user_id=eq.${session.user.id}&meal_id=eq.${id}`,{method:"DELETE",token:session.access_token});
      setLockedMeals(p=>{const n={...p};delete n[id];return n;});
    }else{
      await sb(`/rest/v1/locked_meals`,{method:"POST",body:{user_id:session.user.id,meal_id:id},token:session.access_token});
      setLockedMeals(p=>({...p,[id]:true}));
    }
  }

  async function toggleFavorite(meal,isDinner=false){
    if(!session)return;
    const existing=favorites.find(f=>f.name===meal.name);
    if(existing){
      await sb(`/rest/v1/favorites?id=eq.${existing.id}`,{method:"DELETE",token:session.access_token});
      setFavorites(p=>p.filter(f=>f.id!==existing.id));
    }else{
      const payload={user_id:session.user.id,meal_id:meal.id,meal_type:isDinner?"dinner":(meal.type||"dinner"),name:meal.name,flavor:meal.flavor,description:meal.desc||meal.description,cal:meal.cal,prot:meal.prot,carbs:meal.carbs,fat:meal.fat,tags:meal.tags||null};
      const res=await sb(`/rest/v1/favorites`,{method:"POST",body:payload,token:session.access_token});
      if(res&&res[0])setFavorites(p=>[res[0],...p]);
    }
  }

  async function rateHistoryItem(item,rating){
    if(!session)return;
    await sb(`/rest/v1/meal_history?id=eq.${item.id}`,{method:"PATCH",body:{rating},token:session.access_token});
    setHistory(p=>p.map(h=>h.id===item.id?{...h,rating}:h));
  }

  async function saveToHistory(meal,isDinner=false){
    if(!session)return;
    try{
      const payload={user_id:session.user.id,week_start:weekStart(),meal_id:meal.id,meal_name:meal.name,meal_type:isDinner?"dinner":(meal.type||"meal"),is_ai_generated:true};
      const res=await sb(`/rest/v1/meal_history`,{method:"POST",body:payload,token:session.access_token});
      if(res&&res[0])setHistory(p=>[res[0],...p.filter(h=>!(h.meal_id===meal.id&&h.week_start===weekStart()))]);
    }catch(e){}
  }

  async function regenMeal(meal){
    if(lockedMeals[meal.id]||generating[meal.id])return;
    if(!settings.apiKey&&!FALLBACK_KEY){setGenErrors(e=>({...e,[meal.id]:"No API key configured."}));return;}
    setGenerating(g=>({...g,[meal.id]:true}));setGenErrors(e=>({...e,[meal.id]:null}));
    try{
      const r=await aiRegenMeal({meal,allMeals:meals,allDinners:dinners,settings,apiKey:settings.apiKey});
      setMealOverrides(p=>({...p,[meal.id]:r}));
      if(session){
        await sb(`/rest/v1/meal_overrides`,{method:"POST",body:{user_id:session.user.id,meal_id:meal.id,name:r.name,flavor:r.flavor,description:r.desc,cal:r.cal,prot:r.prot,carbs:r.carbs,fat:r.fat},token:session.access_token});
        await saveToHistory({...meal,...r},false);
      }
    }catch(e){setGenErrors(e=>({...e,[meal.id]:"Couldn't generate -- check your API key."}));}
    finally{setGenerating(g=>({...g,[meal.id]:false}));}
  }

  async function regenDinner(dinner){
    if(lockedMeals[dinner.id]||generating[dinner.id])return;
    if(!settings.apiKey&&!FALLBACK_KEY){setGenErrors(e=>({...e,[dinner.id]:"No API key configured."}));return;}
    setGenerating(g=>({...g,[dinner.id]:true}));setGenErrors(e=>({...e,[dinner.id]:null}));
    try{
      const r=await aiRegenDinner({dinner,allDinners:dinners,settings,apiKey:settings.apiKey});
      setDinnerOverrides(p=>({...p,[dinner.id]:r}));
      if(session){
        await sb(`/rest/v1/meal_overrides`,{method:"POST",body:{user_id:session.user.id,meal_id:dinner.id,name:r.name,flavor:r.flavor,description:r.desc,tags:r.tags},token:session.access_token});
        await saveToHistory({...dinner,...r},true);
      }
    }catch(e){setGenErrors(e=>({...e,[dinner.id]:"Couldn't generate -- check your API key."}));}
    finally{setGenerating(g=>({...g,[dinner.id]:false}));}
  }

  async function addPantryItem(){
    if(!pantryInput.trim()||!session)return;
    try{
      const res=await sb(`/rest/v1/pantry`,{method:"POST",body:{user_id:session.user.id,ingredient:pantryInput.trim(),quantity:pantryQtyInput.trim()||null},token:session.access_token});
      if(res&&res[0])setPantry(p=>[res[0],...p]);
      setPantryInput("");setPantryQtyInput("");
    }catch(e){console.error(e);}
  }
  async function removePantryItem(id){
    if(!session)return;
    await sb(`/rest/v1/pantry?id=eq.${id}`,{method:"DELETE",token:session.access_token});
    setPantry(p=>p.filter(i=>i.id!==id));
  }
  async function updateActiveSwaps(newSwaps){
    setActiveSwaps(newSwaps);
    if(session){
      await sb(`/rest/v1/profiles`,{method:"POST",body:{id:session.user.id,active_swaps:newSwaps,updated_at:new Date().toISOString()},token:session.access_token});
    }
  }

  const activeFilters=settings.dietaryFilters||[];
  const filterStrip=activeFilters.length>0&&(
    <div style={{padding:"7px 15px 0",display:"flex",gap:5,flexWrap:"wrap"}}>
      {activeFilters.map(id=>{const f=DIETARY_FILTERS.find(d=>d.id===id);return <span key={id} style={{fontSize:9,fontWeight:700,padding:"3px 8px",borderRadius:20,background:"rgba(43,191,170,0.15)",color:"var(--teal)"}}>{f?.label}</span>;})}
    </div>
  );

  function MealCard({meal}){
    const sm=scaledMeal(meal);
    const hc=hcFor(meal.type);
    const occ=occFor(meal.type);
    const maxOcc=7;
    const isPartial=hc<settings.familySize||occ<maxOcc;
    const isLocked=!!lockedMeals[meal.id];
    const isGen=!!generating[meal.id];
    const err=genErrors[meal.id];
    const isDinnerPH=meal.id==="dinner-placeholder";
    const isOverridden=!!mealOverrides[meal.id];
    const isFav=favorites.some(f=>f.name===meal.name);
    return(
      <div className={`meal-card ${meal.type}${isLocked?" locked":""}${isGen?" generating":""}`}>
        <div className="meal-accent"/>
        <div className="meal-type-row">
          <span className="meal-badge">{meal.label}</span>
          {meal.prepTag&&<span className="prep-tag">{meal.prepTag}</span>}
          <span className={`hc-badge${isPartial?" partial":""}`}>{hc}p / {occ}x</span>
          {!isDinnerPH&&(
            <div className="meal-actions">
              <button className={`meal-action-btn fav-btn${isFav?" on":""}`} onClick={()=>toggleFavorite(meal)} title="Favorite">*</button>
              <button className={`meal-action-btn lock-btn${isLocked?" on":""}`} onClick={()=>toggleLock(meal.id)} title="Lock">L</button>
              <button className="meal-action-btn regen-btn" onClick={()=>regenMeal(meal)} disabled={isLocked||isGen} title="Regenerate">R</button>
            </div>
          )}
        </div>
        {isGen
          ?<div className="generating-shimmer"><div className="dot-pulse"><span/><span/><span/></div>Generating...</div>
          :(
            <>
              <div className="meal-name">{meal.name}</div>
              <div className="flavor-line">{meal.flavor}</div>
              <div className="meal-desc">{meal.desc}</div>
              <div className="chips">
                <span className="chip chip-cal">~{sm.cal} cal</span>
                <span className="chip chip-prot">{sm.prot}g protein</span>
                <span className="chip chip-neutral">{sm.carbs}g carbs</span>
                <span className="chip chip-neutral">{sm.fat}g fat</span>
              </div>
              {!isDinnerPH&&<RecipeSection mealId={meal.id} mealName={meal.name} mealDesc={meal.desc} mealType={meal.type} hasDefault={!!DEFAULT_RECIPES[meal.id]&&!isOverridden} settings={settings} apiKey={settings.apiKey}/>}
              {err&&<div className="error-toast">{err}</div>}
            </>
          )
        }
      </div>
    );
  }

  function DinnerCard({dinner}){
    const isLocked=!!lockedMeals[dinner.id];
    const isGen=!!generating[dinner.id];
    const err=genErrors[dinner.id];
    const isOverridden=!!dinnerOverrides[dinner.id];
    const isFav=favorites.some(f=>f.name===dinner.name);
    return(
      <div className={`dinner-card${isLocked?" locked":""}${isGen?" generating":""}`}>
        <div className="dinner-inner">
          <div className="day-col"><span className="day-abbr">{dinner.day}</span></div>
          <div className="vbar"/>
          <div className="dinner-body">
            <div className="dinner-top-row">
              <div className="dinner-name">{isGen?<span style={{color:"var(--teal)",fontStyle:"italic",fontSize:13}}>Generating...</span>:dinner.name}</div>
              <div className="meal-actions" style={{marginLeft:0,flexShrink:0}}>
                <button className={`meal-action-btn fav-btn${isFav?" on":""}`} onClick={()=>toggleFavorite(dinner,true)}>*</button>
                <button className={`meal-action-btn lock-btn${isLocked?" on":""}`} onClick={()=>toggleLock(dinner.id)}>L</button>
                <button className="meal-action-btn regen-btn" onClick={()=>regenDinner(dinner)} disabled={isLocked||isGen}>R</button>
              </div>
            </div>
            {!isGen&&(
              <>
                <div className="dinner-flavor">{dinner.flavor}</div>
                <div className="dinner-desc">{dinner.desc}</div>
                <div className="dtags">{(dinner.tags||[]).map(([cls,lbl],j)=><span key={j} className={`dtag dtag-${cls}`}>{lbl}</span>)}</div>
                <RecipeSection mealId={dinner.id} mealName={dinner.name} mealDesc={dinner.desc} mealType="dinner" hasDefault={!!DEFAULT_RECIPES[dinner.id]&&!isOverridden} settings={settings} apiKey={settings.apiKey}/>
                {err&&<div className="error-toast">{err}</div>}
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  if(authLoading)return(
    <><style>{css}</style><div className="app"><div className="loading-screen"><div className="loading-logo">Meal<em>Plan</em></div><div className="dot-pulse"><span/><span/><span/></div></div></div></>
  );

  if(!session)return(
    <><style>{css}</style>
    <div className="app">
      <div className="auth-wrap">
        <div className="auth-logo">Meal<em>Plan</em></div>
        <div className="auth-sub">Flavor-first weekly meal planning. Bold meals, real prep, macros on point. Your plan syncs across every device.</div>
        <div className="auth-tabs">
          <button className={`auth-tab${authTab==="signin"?" active":""}`} onClick={()=>{setAuthTab("signin");setAuthError("");setAuthSuccess("");}}>Sign In</button>
          <button className={`auth-tab${authTab==="signup"?" active":""}`} onClick={()=>{setAuthTab("signup");setAuthError("");setAuthSuccess("");}}>Create Account</button>
        </div>
        <div className="auth-field">
          <label className="auth-label">Email</label>
          <input className="auth-input" type="email" placeholder="you@example.com" value={authEmail} onChange={e=>setAuthEmail(e.target.value)} onKeyDown={e=>e.key==="Enter"&&(authTab==="signin"?handleSignIn():handleSignUp())}/>
        </div>
        <div className="auth-field">
          <label className="auth-label">Password</label>
          <input className="auth-input" type="password" placeholder="Min. 6 characters" value={authPassword} onChange={e=>setAuthPassword(e.target.value)} onKeyDown={e=>e.key==="Enter"&&(authTab==="signin"?handleSignIn():handleSignUp())}/>
        </div>
        <button className="auth-btn" onClick={authTab==="signin"?handleSignIn:handleSignUp} disabled={authBusy||!authEmail||!authPassword}>
          {authBusy?"...":(authTab==="signin"?"Sign In":"Create Account")}
        </button>
        {authError&&<div className="auth-error">{authError}</div>}
        {authSuccess&&<div className="auth-success">{authSuccess}</div>}
      </div>
    </div></>
  );

  if(dataLoading)return(
    <><style>{css}</style><div className="app"><div className="loading-screen"><div className="loading-logo">Meal<em>Plan</em></div><div style={{fontSize:12,color:"var(--ash)"}}>Loading your plan...</div><div className="dot-pulse"><span/><span/><span/></div></div></div></>
  );

  return(
    <><style>{css}</style>
    <div className="app">
      <nav className="top-nav">
        {[["meal","Meal Plan"],["system","Weekly"],["pantry","Pantry"],["history","History"],["settings","Settings"]].map(([id,lbl])=>(
          <button key={id} className={`top-nav-btn${topTab===id?" active":""}`} onClick={()=>setTopTab(id)}>{lbl}</button>
        ))}
      </nav>

      {topTab==="meal"&&(<>
        <div className="hero">
          <div className="hero-bg">EAT</div>
          <div className="eyebrow">Flavor-First - {settings.calories} cal - {settings.protein}g protein{activeFilters.length?` - ${activeFilters.length} filter${activeFilters.length>1?"s":""}`:""}</div>
          <h1>Food you'll actually <em>crave.</em></h1>
          <p className="hero-sub">Tap R to regenerate, L to lock, * to favorite. All changes sync to your account.</p>
          <div className="stats-row">
            <div className="stat-box"><span className="stat-num orange">~{settings.calories}</span><div className="stat-label">Cal / day</div></div>
            <div className="stat-box"><span className="stat-num lime">{settings.protein}g+</span><div className="stat-label">Protein</div></div>
            <div className="stat-box"><span className="stat-num teal">~${scaledBudget}</span><div className="stat-label">/ week</div></div>
          </div>
        </div>
        <div className="sub-tabs">
          {[["daily","Daily Meals"],["dinners","Dinners"],["grocery","Grocery"],["tips","Prep Tips"]].map(([id,lbl])=>(
            <button key={id} className={`sub-tab${mealTab===id?" active":""}`} onClick={()=>setMealTab(id)}>{lbl}</button>
          ))}
        </div>
        {filterStrip}

        {mealTab==="daily"&&(
          <div className="panel">
            <p className="sec-title">Daily Template</p>
            <p className="sec-sub">Same structure every day. Dinners rotate. Never boring.</p>
            {meals.map(m=> <MealCard key={m.id} meal={m}/>)}
            <div className="divider"/>
            <p className="sec-title" style={{fontSize:16,marginBottom:9}}>Daily Totals</p>
            <div className="totals-grid">
              <div className="total-box"><div className="total-label">Calories</div><div className="total-num orange">~{scaledTotal.cal}</div></div>
              <div className="total-box"><div className="total-label">Protein</div><div className="total-num lime-c">~{scaledTotal.prot}g</div></div>
              <div className="total-box"><div className="total-label">Carbs</div><div className="total-num white">~{scaledTotal.carbs}g</div></div>
              <div className="total-box"><div className="total-label">Fat</div><div className="total-num white">~{scaledTotal.fat}g</div></div>
            </div>
          </div>
        )}

        {mealTab==="dinners"&&(
          <div className="panel">
            <p className="sec-title">Dinner Rotation</p>
            <p className="sec-sub">7 nights. R to regenerate with AI -- your dietary filters apply automatically.</p>
            {dinners.map(d=> <DinnerCard key={d.id} dinner={d}/>)}
          </div>
        )}

        {mealTab==="grocery"&&(
          <div className="panel">
            <p className="sec-title">Grocery List</p>
            <p className="sec-sub">Quantities reflect eaters and frequency. Teal = swap additions. Amber = in your pantry.</p>
            <div className="budget-stripe">
              <div className="budget-icon">$</div>
              <div><div className="budget-num">~${scaledBudget}-{scaledBudget+5}</div><div className="budget-sub">Est. weekly total - {settings.familySize} in household</div></div>
            </div>
            {pantryMatches.length>0&&(
              <div className="pantry-in-grocery">Already in your pantry: {pantryMatches.join(", ")}. Items are still shown -- uncheck when shopping.</div>
            )}
            {(activeBfSwap.id!=="bf-default"||activeLuSwap.id!=="lu-default")&&(
              <div style={{background:"rgba(43,191,170,0.08)",border:"1px solid rgba(43,191,170,0.2)",borderRadius:11,padding:"9px 13px",marginBottom:12,fontSize:11,color:"var(--teal)",lineHeight:1.5}}>
                <strong style={{display:"block",marginBottom:2}}>Active swaps:</strong>
                {activeBfSwap.id!=="bf-default"&&<div>Breakfast: {activeBfSwap.label}</div>}
                {activeLuSwap.id!=="lu-default"&&<div>Lunch: {activeLuSwap.label}</div>}
              </div>
            )}
            {Object.entries(effectiveGrocery).map(([section,items])=>(
              <div key={section} className="g-section">
                <div className="g-heading">{section}</div>
                <div className="g-grid">
                  {items.map(([label,baseQty,mealType,isSwap])=>{
                    const key=`${section}-${label}`;
                    const done=!!checkedGrocery[key];
                    const inPantry=pantrySet.has(label.toLowerCase());
                    return(
                      <div key={key} className={`g-item${done?" done":""}`} onClick={()=>setCheckedGrocery(p=>({...p,[key]:!p[key]}))}>
                        <div className={`g-box${done?" done":""}`} style={isSwap?{borderColor:"var(--teal)"}:inPantry?{borderColor:"var(--amber)"}:{}}>{done&&<span style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",fontSize:"9px",fontWeight:800,color:"var(--ink)"}}>x</span>}</div>
                        <span className="g-label" style={isSwap?{color:"var(--teal)"}:inPantry?{color:"var(--amber)"}:{}}>{label} ({scaleQty(baseQty,mealType,settings)})</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {mealTab==="tips"&&(
          <div className="panel">
            <p className="sec-title">Prep and Tips</p>
            <div className="tip-card accent"><span className="tip-emoji">~</span><div className="tip-title">The Sunday 90-minute power prep</div><div className="tip-body">Marinate and bake chicken. Cook cilantro-lime rice. Batch soft-boil 10 eggs. Portion 5 overnight oat jars. Make pico de gallo. Every breakfast and lunch handled for the week.</div></div>
            {activeBfSwap.id!=="bf-default"&&<div className="tip-card accent2"><span className="tip-emoji">o</span><div className="tip-title">This week's breakfast: {activeBfSwap.label}</div><div className="tip-body">{activeBfSwap.prepNote}</div></div>}
            {activeLuSwap.id!=="lu-default"&&<div className="tip-card dark" style={{borderColor:"rgba(43,191,170,0.25)"}}><span className="tip-emoji">+</span><div className="tip-title">This week's lunch: {activeLuSwap.label}</div><div className="tip-body" style={{color:"var(--ghost)"}}>{activeLuSwap.prepNote}</div></div>}
            <div className="tip-card dark"><span className="tip-emoji">^</span><div className="tip-title">Hitting {settings.protein}g protein without thinking</div><div className="tip-body">Breakfast ~{scaledMeal(meals[0]).prot}g, snack ~{scaledMeal(meals[1]).prot}g, lunch ~{scaledMeal(meals[2]).prot}g, afternoon snack ~{scaledMeal(meals[3]).prot}g. That's ~{[0,1,2,3].reduce((a,i)=>a+scaledMeal(meals[i]).prot,0)}g before dinner.</div></div>
            <div className="tip-card dark"><span className="tip-emoji">i</span><div className="tip-title">R, L, * explained</div><div className="tip-body">R = regenerate with AI (respects dietary filters). L = lock to prevent regeneration. * = save to favorites. All actions sync to your account across devices.</div></div>
          </div>
        )}
      </>)}

      {topTab==="system"&&(<>
        <div className="hero">
          <div className="hero-bg">SYS</div>
          <div className="eyebrow">Your Repeatable System</div>
          <h1>Set it up once.<br/><em className="amber">Run it forever.</em></h1>
          <p className="hero-sub">One Sunday session, a clear weekly rhythm, and smart swaps so it never gets stale.</p>
        </div>
        <div className="sub-tabs">
          {[["rhythm","Rhythm"],["sunday","Sunday Prep"],["swaps","Swaps"],["month","Month"]].map(([id,lbl])=>(
            <button key={id} className={`sub-tab${systemTab===id?" active":""}`} onClick={()=>setSystemTab(id)}>{lbl}</button>
          ))}
        </div>

        {systemTab==="rhythm"&&(
          <div className="panel">
            <p className="sec-title">The Weekly Rhythm</p>
            <p className="sec-sub">Same skeleton every week. Takes less mental energy each time.</p>
            <div className="accent-card fire">
              <div className="a-label" style={{color:"rgba(255,255,255,0.6)"}}>The Core Idea</div>
              <div className="a-title">Breakfasts and lunches never change. Dinners rotate. You decide nothing during the week.</div>
            </div>
            <div className="timeline" style={{marginTop:8}}>
              {[
                {dayClass:"orange",day:"Saturday Evening - 10 min",title:"Quick scan and grocery order",body:"Check the fridge, open the grocery list, uncheck everything, check off what you have. Order online for Sunday delivery."},
                {dayClass:"gold",day:"Sunday - 90-min Prep Block",title:"The one session that runs your whole week",body:"See Sunday Prep tab for the exact steps. By the end: 5 breakfast jars, 5 lunch bowls, 10 eggs, birria started."},
                {dayClass:"teal",day:"Mon-Thu - Zero effort",title:"Grab, heat, eat",body:"Breakfast jar from the fridge. Snack eggs ready. Lunch bowl: 2 min in the microwave. Dinner follows the rotation."},
                {dayClass:"lime",day:"Fri-Sat - Wind down",title:"Fridge-clearing dinners",body:"Salmon and Tuscan skillet use up remaining produce. Saturday night, note what ran out."},
              ].map((item,i)=>(
                <div key={i} className="tl-item">
                  <div className="tl-dot"/>
                  <div className={`tl-day ${item.dayClass}`}>{item.day}</div>
                  <div className="tl-title">{item.title}</div>
                  <div className="tl-body">{item.body}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {systemTab==="sunday"&&(
          <div className="panel">
            <p className="sec-title">Sunday Prep Checklist</p>
            <p className="sec-sub">90 minutes. Do these in order -- the oven and stovetop overlap perfectly.</p>
            <div className="progress-wrap">
              <div className="progress-label"><span>Progress</span><span>{prepDone} / {CHECKLIST_ITEMS.length} done</span></div>
              <div className="progress-bar"><div className="progress-fill" style={{width:`${prepPct}%`}}/></div>
            </div>
            {CHECKLIST_ITEMS.map((item,i)=>{
              const done=!!checkedPrep[i];
              return(
                <div key={i} className={`check-item${done?" done":""}`} onClick={()=>setCheckedPrep(p=>({...p,[i]:!p[i]}))}>
                  <div className={`check-box${done?" done":""}`}>{done&&<span style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",fontSize:"11px",fontWeight:800,color:"var(--ink)"}}>x</span>}</div>
                  <div><div className="check-name">{item.name}</div><div className="check-detail">{item.detail}</div><span className={`time-pill ${item.timeClass}`}>{item.time}</span></div>
                </div>
              );
            })}
            <div className="accent-card teal-card" style={{marginTop:16}}>
              <div className="a-title">Total active time: ~60 min</div>
              <div className="a-body">The oven and slow cooker do the heavy lifting. Put on a podcast.</div>
            </div>
          </div>
        )}

        {systemTab==="swaps"&&(
          <div className="panel">
            <p className="sec-title">Keep It Fresh</p>
            <p className="sec-sub">Pick this week's swap. Grocery list and prep tips update automatically. Saves to your account.</p>
            <div style={{marginBottom:20}}>
              <div style={{fontFamily:"'Syne',sans-serif",fontSize:10,fontWeight:800,letterSpacing:"2px",textTransform:"uppercase",color:"var(--amber)",marginBottom:9}}>Breakfast</div>
              {BREAKFAST_SWAPS.map(swap=>{
                const active=activeSwaps.breakfast===swap.id;
                return(
                  <div key={swap.id} onClick={()=>updateActiveSwaps({...activeSwaps,breakfast:swap.id})}
                    style={{background:active?"rgba(245,166,35,0.1)":"var(--ink2)",border:`1.5px solid ${active?"rgba(245,166,35,0.5)":"var(--border)"}`,borderRadius:11,padding:"11px 13px",marginBottom:6,cursor:"pointer",transition:"all 0.15s"}}>
                    <div style={{display:"flex",alignItems:"center",gap:8}}>
                      <div style={{width:15,height:15,borderRadius:"50%",border:`2px solid ${active?"var(--amber)":"var(--smoke)"}`,background:active?"var(--amber)":"transparent",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
                        {active&&<div style={{width:5,height:5,borderRadius:"50%",background:"var(--ink)"}}/>}
                      </div>
                      <div style={{flex:1}}>
                        <div style={{fontSize:13,fontWeight:600,color:active?"var(--amber)":"var(--ghost)",marginBottom:1}}>{swap.label}</div>
                        <div style={{fontSize:11,color:"var(--ash)"}}>{swap.sublabel}</div>
                      </div>
                      {swap.isDefault&&<span style={{fontSize:8,fontWeight:700,letterSpacing:1,textTransform:"uppercase",color:"var(--smoke)",padding:"2px 6px",borderRadius:20,border:"1px solid var(--smoke)"}}>Default</span>}
                    </div>
                    {active&&!swap.isDefault&&<div style={{marginTop:7,paddingTop:7,borderTop:"1px solid rgba(255,255,255,0.07)",fontSize:12,color:"var(--fog)",lineHeight:1.5}}>{swap.desc}</div>}
                  </div>
                );
              })}
            </div>
            <div style={{marginBottom:20}}>
              <div style={{fontFamily:"'Syne',sans-serif",fontSize:10,fontWeight:800,letterSpacing:"2px",textTransform:"uppercase",color:"var(--teal)",marginBottom:9}}>Lunch</div>
              {LUNCH_SWAPS.map(swap=>{
                const active=activeSwaps.lunch===swap.id;
                return(
                  <div key={swap.id} onClick={()=>updateActiveSwaps({...activeSwaps,lunch:swap.id})}
                    style={{background:active?"rgba(43,191,170,0.08)":"var(--ink2)",border:`1.5px solid ${active?"rgba(43,191,170,0.4)":"var(--border)"}`,borderRadius:11,padding:"11px 13px",marginBottom:6,cursor:"pointer",transition:"all 0.15s"}}>
                    <div style={{display:"flex",alignItems:"center",gap:8}}>
                      <div style={{width:15,height:15,borderRadius:"50%",border:`2px solid ${active?"var(--teal)":"var(--smoke)"}`,background:active?"var(--teal)":"transparent",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
                        {active&&<div style={{width:5,height:5,borderRadius:"50%",background:"var(--ink)"}}/>}
                      </div>
                      <div style={{flex:1}}>
                        <div style={{fontSize:13,fontWeight:600,color:active?"var(--teal)":"var(--ghost)",marginBottom:1}}>{swap.label}</div>
                        <div style={{fontSize:11,color:"var(--ash)"}}>{swap.sublabel}</div>
                      </div>
                      {swap.isDefault&&<span style={{fontSize:8,fontWeight:700,letterSpacing:1,textTransform:"uppercase",color:"var(--smoke)",padding:"2px 6px",borderRadius:20,border:"1px solid var(--smoke)"}}>Default</span>}
                    </div>
                    {active&&!swap.isDefault&&<div style={{marginTop:7,paddingTop:7,borderTop:"1px solid rgba(255,255,255,0.07)",fontSize:12,color:"var(--fog)",lineHeight:1.5}}>{swap.desc}</div>}
                  </div>
                );
              })}
            </div>
            <div className="divider"/>
            <div style={{fontFamily:"'Syne',sans-serif",fontSize:10,fontWeight:800,letterSpacing:"2px",textTransform:"uppercase",color:"var(--hot2)",marginBottom:9}}>Dinner Inspiration</div>
            <p style={{fontSize:12,color:"var(--ash)",marginBottom:11,lineHeight:1.5}}>Use R on any dinner card to swap it entirely with AI.</p>
            {[["Smash burger night","Turkey smash patties"],["Peanut noodles","Sesame noodles with ground pork"],["Salmon with sriracha","Miso-glazed salmon"],["Beef chili","White chicken chili"],["Tuscan skillet","Shrimp version"]].map(([from,to],j)=>(
              <div key={j} className="swap-row"><span className="swap-from">{from}</span><span className="swap-arrow">-&gt;</span><span className="swap-to">{to}</span></div>
            ))}
          </div>
        )}

        {systemTab==="month"&&(
          <div className="panel">
            <p className="sec-title">Month at a Glance</p>
            {[
              {wClass:"w1",wLabel:"Week 1",focus:"Learn the system",title:"Run it exactly as written",body:"Follow the Sunday checklist step by step. Expect the full 90 minutes."},
              {wClass:"w2",wLabel:"Week 2",focus:"Find your pace",title:"Same plan, faster execution",body:"The second time drops to ~70 minutes. Swap one breakfast topping."},
              {wClass:"w3",wLabel:"Week 3",focus:"Make it yours",title:"Swap a lunch protein, try one new dinner",body:"Prep under 60 minutes. Use R to regenerate a dinner. Grocery scan takes 5 minutes."},
              {wClass:"w4",wLabel:"Week 4",focus:"It's automatic",title:"Autopilot mode",body:"Not reading any guides. Sunday prep 55 minutes. Macros consistent. Budget predictable."},
            ].map((w,i)=>(
              <div key={i} style={{marginTop:i>0?7:0}}>
                <div className="week-badge"><span className={`week-num ${w.wClass}`}>{w.wLabel}</span><span className="week-focus">{w.focus}</span></div>
                <div className="month-card"><div className="month-card-title">{w.title}</div><div className="month-card-body">{w.body}</div></div>
              </div>
            ))}
            <div className="divider"/>
            <div className="accent-card fire"><div className="a-title">The golden rule: protect Sunday prep time</div><div className="a-body" style={{marginTop:4}}>Guard that 90-minute block like a meeting you can't cancel.</div></div>
          </div>
        )}
      </>)}

      {topTab==="pantry"&&(<>
        <div className="hero">
          <div className="hero-bg">PAN</div>
          <div className="eyebrow">What's In Your Kitchen</div>
          <h1>Your <em>pantry.</em></h1>
          <p className="hero-sub">Track what you have on hand. Pantry items show in amber on the grocery list so you don't double-buy.</p>
        </div>
        <div className="panel">
          <p className="sec-title">Add Item</p>
          <div className="pantry-input-row">
            <input className="pantry-input" placeholder="Ingredient..." value={pantryInput} onChange={e=>setPantryInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addPantryItem()}/>
            <input className="pantry-input" style={{maxWidth:90}} placeholder="Amount..." value={pantryQtyInput} onChange={e=>setPantryQtyInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addPantryItem()}/>
            <button className="pantry-add-btn" onClick={addPantryItem}>Add</button>
          </div>
          {pantry.length===0
            ?<div style={{textAlign:"center",padding:"36px 0",color:"var(--ash)",fontSize:13}}>No pantry items yet. Add ingredients you already have and they'll highlight amber on your grocery list.</div>
            :(
              <>
                <p className="sec-title" style={{fontSize:15,marginBottom:10}}>{pantry.length} item{pantry.length!==1?"s":""} on hand</p>
                {pantry.map(item=>(
                  <div key={item.id} className="pantry-item">
                    <div className="pantry-name">{item.ingredient}</div>
                    {item.quantity&&<div className="pantry-qty">{item.quantity}</div>}
                    <button className="pantry-remove" onClick={()=>removePantryItem(item.id)}>x</button>
                  </div>
                ))}
              </>
            )
          }
        </div>
      </>)}

      {topTab==="history"&&(<>
        <div className="hero">
          <div className="hero-bg">HIS</div>
          <div className="eyebrow">Your Meal History</div>
          <h1>What you've <em>made.</em></h1>
          <p className="hero-sub">Rate meals you've tried. Star * to save to favorites. All synced to your account.</p>
        </div>
        <div className="sub-tabs">
          {[["history-list","History"],["favs","Favorites"]].map(([id,lbl])=>(
            <button key={id} className={`sub-tab${historyTab===id?" active":""}`} onClick={()=>setHistoryTab(id)}>{lbl}</button>
          ))}
        </div>
        {historyTab==="history-list"&&(
          <div className="panel">
            {history.length===0
              ?<div style={{textAlign:"center",padding:"36px 0",color:"var(--ash)",fontSize:13}}>No history yet. Meals you regenerate with AI are tracked here automatically.</div>
              :history.map(item=>(
                <div key={item.id} className="history-card">
                  <div className="history-week">{item.week_start} - {item.meal_type}</div>
                  <div className="history-name">{item.meal_name}</div>
                  {item.is_ai_generated&&<div style={{fontSize:9,color:"var(--teal)",marginTop:2,fontWeight:700,letterSpacing:"1px",textTransform:"uppercase"}}>AI Generated</div>}
                  <div className="star-row">
                    {[1,2,3,4,5].map(n=>(
                      <span key={n} className={`star${(item.rating||0)>=n?" on":""}`} onClick={()=>rateHistoryItem(item,n)}>{(item.rating||0)>=n?"*":"*"}</span>
                    ))}
                    <span style={{fontSize:11,color:"var(--ash)",marginLeft:4,alignSelf:"center"}}>{item.rating?`${item.rating}/5`:"Rate this"}</span>
                  </div>
                </div>
              ))
            }
          </div>
        )}
        {historyTab==="favs"&&(
          <div className="panel">
            {favorites.length===0
              ?<div style={{textAlign:"center",padding:"36px 0",color:"var(--ash)",fontSize:13}}>No favorites yet. Tap * on any meal or dinner card to save it here.</div>
              :favorites.map(fav=>(
                <div key={fav.id} className="fav-card">
                  <div className="fav-body">
                    <div className="fav-name">{fav.name}</div>
                    <div className="fav-type">{fav.meal_type}</div>
                    {fav.description&&<div style={{fontSize:11,color:"var(--fog)",marginTop:3,lineHeight:1.4}}>{fav.description}</div>}
                    {(fav.cal||fav.prot)&&<div style={{display:"flex",gap:5,marginTop:5}}>{fav.cal&&<span className="chip chip-cal">~{fav.cal} cal</span>}{fav.prot&&<span className="chip chip-prot">{fav.prot}g protein</span>}</div>}
                  </div>
                  <button className="fav-use-btn" onClick={()=>{
                    const slot=DEFAULT_MEALS.find(m=>m.type===fav.meal_type&&m.id!=="dinner-placeholder");
                    if(slot)setMealOverrides(p=>({...p,[slot.id]:{name:fav.name,flavor:fav.flavor,desc:fav.description}}));
                    setTopTab("meal");setMealTab("daily");
                  }}>Use</button>
                </div>
              ))
            }
          </div>
        )}
      </>)}

      {topTab==="settings"&&(<>
        <div className="hero">
          <div className="hero-bg">SET</div>
          <div className="eyebrow">Your Account</div>
          <h1>Your goals,<br/><em>your numbers.</em></h1>
          <p className="hero-sub">Signed in as {session.user.email}. All settings sync across devices.</p>
        </div>
        <div className="panel">
          <div className="preview-card">
            <div className="preview-title">Current Plan</div>
            <div className="preview-grid">
              <div style={{background:"rgba(255,255,255,0.04)",borderRadius:10,padding:"8px 10px"}}><div className="preview-val" style={{color:"var(--hot2)"}}>{settings.calories}</div><div className="preview-key">Cal / day</div></div>
              <div style={{background:"rgba(255,255,255,0.04)",borderRadius:10,padding:"8px 10px"}}><div className="preview-val" style={{color:"var(--lime)"}}>{settings.protein}g</div><div className="preview-key">Protein</div></div>
              <div style={{background:"rgba(255,255,255,0.04)",borderRadius:10,padding:"8px 10px"}}><div className="preview-val" style={{color:"var(--teal)"}}>{settings.familySize}</div><div className="preview-key">Household</div></div>
              <div style={{background:"rgba(255,255,255,0.04)",borderRadius:10,padding:"8px 10px"}}><div className="preview-val" style={{color:"var(--amber)"}}>${scaledBudget}</div><div className="preview-key">Est. budget</div></div>
            </div>
          </div>

          <div className="settings-section">
            <div className="settings-section-title">AI API Key</div>
            <div className="api-key-row">
              <div className="setting-label" style={{marginBottom:6}}>Claude API Key</div>
              <input className="setting-input wide" type="password" placeholder="sk-ant-api03-..." value={draftSettings.apiKey||""} onChange={e=>setDraftSettings(s=>({...s,apiKey:e.target.value}))}/>
              <div className="api-key-status">
                <div className={`api-dot${settings.apiKey?" set":" unset"}`}/>
                <span style={{color:settings.apiKey?"var(--teal)":"var(--ash)"}}>{settings.apiKey?"Key saved - AI features active":"No key - AI features disabled"}</span>
              </div>
            </div>
            <p style={{fontSize:10,color:"var(--ash)",lineHeight:1.5,marginTop:4}}>Get a free key at console.anthropic.com. Stored locally in your browser only -- never sent to our servers.</p>
          </div>

          <div className="settings-section">
            <div className="settings-section-title">Dietary Filters</div>
            <p style={{fontSize:12,color:"var(--ash)",marginBottom:11,lineHeight:1.5}}>Applied whenever you regenerate meals with AI. Strictly respected.</p>
            <div className="filter-pill-row">
              {DIETARY_FILTERS.map(f=>(
                <button key={f.id} className={`filter-pill${(draftSettings.dietaryFilters||[]).includes(f.id)?" on":""}`} onClick={()=>toggleDraftFilter(f.id)}>{f.label}</button>
              ))}
            </div>
          </div>

          <div className="settings-section">
            <div className="settings-section-title">Nutrition Targets</div>
            <div className="setting-row">
              <div className="setting-label-wrap"><div className="setting-label">Daily Calories</div><div className="setting-hint">Scales all meal macros proportionally</div></div>
              <div className="setting-input-wrap"><input className="setting-input" type="number" value={draftSettings.calories} onChange={e=>setDraftSettings(s=>({...s,calories:Number(e.target.value)}))}/><span className="setting-unit">cal</span></div>
            </div>
            <div className="setting-row">
              <div className="setting-label-wrap"><div className="setting-label">Daily Protein Goal</div><div className="setting-hint">Shown on meal chips and prep tips</div></div>
              <div className="setting-input-wrap"><input className="setting-input" type="number" value={draftSettings.protein} onChange={e=>setDraftSettings(s=>({...s,protein:Number(e.target.value)}))}/><span className="setting-unit">g</span></div>
            </div>
          </div>

          <div className="settings-section">
            <div className="settings-section-title">Household</div>
            <div className="setting-row">
              <div className="setting-label-wrap"><div className="setting-label">Family Size</div><div className="setting-hint">Total people. If everyone eats every meal, eaters auto-scale with this.</div></div>
              <div className="setting-input-wrap">
                <input className="setting-input" type="number" min="1" max="20" value={draftSettings.familySize} onChange={e=>{
                  const fs=Number(e.target.value);
                  const oldFs=draftSettings.familySize;
                  const hc=Object.fromEntries(Object.entries(draftSettings.headcount||{}).map(([k,v])=>[k,v>=oldFs?fs:Math.min(v,fs)]));
                  setDraftSettings(s=>({...s,familySize:fs,headcount:hc}));
                }}/><span className="setting-unit">people</span>
              </div>
            </div>
            <div className="setting-row">
              <div className="setting-label-wrap"><div className="setting-label">Base Weekly Budget</div><div className="setting-hint">For 4 people -- scales with dinner headcount and nights cooked</div></div>
              <div className="setting-input-wrap"><span className="setting-unit">$</span><input className="setting-input" type="number" value={draftSettings.weeklyBudget} onChange={e=>setDraftSettings(s=>({...s,weeklyBudget:Number(e.target.value)}))}/></div>
            </div>
          </div>

          <div className="settings-section">
            <div className="settings-section-title">Meals This Week</div>
            <p style={{fontSize:11,color:"var(--ash)",marginBottom:11,lineHeight:1.5}}>Set eaters and frequency per meal. Both affect grocery quantities.</p>
            {[{type:"breakfast",icon:"B",label:"Breakfast",maxOcc:7},{type:"snack",icon:"S",label:"Snacks",maxOcc:7},{type:"lunch",icon:"L",label:"Lunch",maxOcc:7},{type:"dinner",icon:"D",label:"Dinner",maxOcc:7}].map(({type,icon,label,maxOcc})=>{
              const hcVal=(draftSettings.headcount||{})[type]??draftSettings.familySize;
              const hcMax=draftSettings.familySize;
              const baseOcc={breakfast:5,snack:5,lunch:5,dinner:7}[type];
              const occVal=(draftSettings.occurrences||{})[type]??baseOcc;
              return(
                <div key={type} style={{background:"var(--ink2)",border:"1px solid var(--border)",borderRadius:11,padding:"11px 13px",marginBottom:6}}>
                  <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:9}}>
                    <span style={{fontSize:14,fontWeight:700,color:"var(--ash)",fontFamily:"'Syne',sans-serif"}}>{icon}</span>
                    <span style={{fontSize:13,fontWeight:600,color:"var(--paper)"}}>{label}</span>
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:7}}>
                    <div>
                      <div style={{fontSize:8,fontWeight:700,letterSpacing:"1.5px",textTransform:"uppercase",color:"var(--ash)",marginBottom:5}}>Eaters</div>
                      <div className="stepper">
                        <button className="stepper-btn" disabled={hcVal<=1} onClick={()=>updateDraftHC(type,hcVal-1)}>-</button>
                        <span className="stepper-val">{hcVal}</span>
                        <button className="stepper-btn" disabled={hcVal>=hcMax} onClick={()=>updateDraftHC(type,hcVal+1)}>+</button>
                      </div>
                      <div style={{fontSize:9,color:"var(--smoke)",marginTop:3,textAlign:"center"}}>max {hcMax}</div>
                    </div>
                    <div>
                      <div style={{fontSize:8,fontWeight:700,letterSpacing:"1.5px",textTransform:"uppercase",color:"var(--ash)",marginBottom:5}}>Times / week</div>
                      <div className="stepper">
                        <button className="stepper-btn" disabled={occVal<=0} onClick={()=>updateDraftOcc(type,occVal-1,maxOcc)}>-</button>
                        <span className="stepper-val">{occVal}</span>
                        <button className="stepper-btn" disabled={occVal>=maxOcc} onClick={()=>updateDraftOcc(type,occVal+1,maxOcc)}>+</button>
                      </div>
                      <div style={{fontSize:9,color:"var(--smoke)",marginTop:3,textAlign:"center"}}>of {maxOcc}</div>
                    </div>
                  </div>
                </div>
              );
            })}
            <p style={{fontSize:10,color:"var(--ash)",marginTop:4,lineHeight:1.5}}>Example: Dinner = 4 eaters, 5 nights = eating out twice. Grocery quantities adjust automatically.</p>
          </div>

          <button className="settings-save-btn" onClick={saveSettings} disabled={savingSettings}>{savingSettings?"Saving...":"Save Settings"}</button>
          <div className="settings-saved" style={{opacity:savedFlash?1:0}}>Saved to your account</div>
          <button className="signout-btn" onClick={handleSignOut}>Sign Out</button>
        </div>
      </>)}
    </div></>
  );
}
