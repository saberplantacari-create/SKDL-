const ISSUER="GABUB72UI2YK5QWNGDWWHIAF55QJFOVF3RRJCWNR3ADL7A6WI5SBRKAU";
const $=id=>document.getElementById(id);
$("year").textContent=new Date().getFullYear();
$("issuerShort").textContent=ISSUER.slice(0,9)+"…"+ISSUER.slice(-6);
$("copyIssuer").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(ISSUER);$("copyIssuer").textContent="Copied"}catch{$("copyIssuer").textContent="Copy unavailable"}});
let connectedAddress="";
async function connectWallet(){
  try{
    const provider=window.freighterApi;
    if(!provider){$("walletState").textContent="Freighter not detected — install the official wallet extension.";window.open("https://www.freighter.app/","_blank","noopener");return;}
    const access=await provider.requestAccess();
    const address=typeof access==="string"?access:(access?.address||access?.publicKey);
    if(!address) throw new Error("Wallet did not return a public address.");
    connectedAddress=address;
    $("walletState").textContent="Connected: "+address.slice(0,8)+"…"+address.slice(-6);
    $("walletState").classList.add("connected");$("walletAddress").textContent=address;
    $("disconnect").hidden=false;$("regWallet").value=address;
  }catch(e){$("walletState").textContent="Connection cancelled or unavailable: "+(e.message||"unknown error");}
}
["connectTop","connectHero","connectMain"].forEach(id=>$(id).addEventListener("click",connectWallet));
$("disconnect").addEventListener("click",()=>{connectedAddress="";$("walletState").textContent="Wallet not connected";$("walletState").classList.remove("connected");$("walletAddress").textContent="";$("disconnect").hidden=true;});
$("registerForm").addEventListener("submit",async e=>{
  e.preventDefault();const address=$("regWallet").value.trim();const msg=$("registerMessage");
  if(!/^G[A-Z2-7]{55}$/.test(address)){msg.textContent="Enter a valid Stellar public address.";return;}
  msg.textContent="Submitting consent-based registration…";
  try{
    const r=await fetch("/api/register",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({publicKey:address,consent:true})});
    const data=await r.json();if(!r.ok)throw new Error(data.error||"Registration failed.");
    msg.textContent="Registration received. You can request deletion using the project contact channel.";
  }catch(err){msg.textContent=err.message+" (API is not configured until the Worker is deployed.)";}
});
const campaignDate=document.documentElement.dataset.airdropDate;
if(campaignDate){const target=new Date(campaignDate).getTime();$("timerNote").textContent="Campaign date configured";setInterval(()=>{let n=Math.max(0,target-Date.now());$("days").textContent=Math.floor(n/86400000);$("hours").textContent=Math.floor(n/3600000)%24;$("minutes").textContent=Math.floor(n/60000)%60;$("seconds").textContent=Math.floor(n/1000)%60;},1000);}
