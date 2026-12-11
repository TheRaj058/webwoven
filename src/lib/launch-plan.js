export const regions = { UK:'GBP (subject to billing support)', Nepal:'NPR', Bangladesh:'BDT', Global:'USD' };
const categories = [
 {pattern:/clothing|fashion|apparel|boutique|streetwear/i, industry:'Fashion & apparel', roots:['Thread','Woven','Loom','Attire','Form'], shop:true},
 {pattern:/restaurant|cafe|coffee|bakery|food|catering/i,industry:'Food & hospitality',roots:['Table','Harvest','Crumb','Savour','Hearth']},
 {pattern:/software|tech|digital|saas|app development/i,industry:'Technology',roots:['Stack','Logic','Pixel','Nexus','Code']},
 {pattern:/beauty|salon|skin|cosmetic/i,industry:'Beauty & wellness',roots:['Bloom','Glow','Aura','Petal','Pure']},
 {pattern:/consult|agency|account|law|service/i,industry:'Professional services',roots:['Clarity','Bridge','Merit','Core','Summit']},
 {pattern:/clean|detailing|plumb|electric|repair/i,industry:'Local services',roots:['Spark','Care','Craft','Fresh','Prime']}
];
export function makePlan(description,region,variant=0){
 const brief=description.trim();
 if(brief.length<15||brief.length>1200||!Object.hasOwn(regions,region)) throw new Error('Please describe your business in 15–1200 characters and choose a region.');
 const cat=categories.find(c=>c.pattern.test(brief))||{industry:'General business',roots:['Origin','Field','North','Kind','Rise']};
 const shop=Boolean(cat.shop||/online shop|ecommerce|e-commerce|sell products|online store/i.test(brief));
 const premium=/premium|luxury|high.end|exclusive/i.test(brief);
 const suffixes=premium?['House','Studio','Collective','Atelier','Works']:['Co','Works','Studio','Direct','Hub'];
 const names=cat.roots.map((root,i)=>{const suffix=suffixes[(i+variant)%suffixes.length];const name=root+' '+suffix;return {name,domain:(root+suffix).toLowerCase()+'.com',status:'unverified',reason:'A concise, industry-relevant name with a clear spelling.'};});
 return {industry:cat.industry,model:shop?'Online retail': 'Business website / enquiries',positioning:premium?'Premium positioning':'Practical, approachable positioning',region,currency:regions[region],names,services:[{title:'Domain registration',detail:'Secure a memorable address after checking availability.',essential:true},{title:shop?'E-commerce website':'Business website',detail:shop?'Product catalogue, checkout and mobile shopping.':'A clear services page, contact options and enquiry conversion.',essential:true},{title:shop?'Managed e-commerce hosting':'Shared or managed website hosting',detail:'Start with a right-sized plan; upgrade when traffic warrants it.',essential:true},{title:'Professional email',detail:'Compare Zoho and Google Workspace once the live catalogue is connected.',essential:true},{title:'Advanced cloud / VPS hosting',detail:'Consider only if workload or traffic justifies it.',essential:false}]};
}