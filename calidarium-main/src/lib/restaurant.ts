export const phone = 'tel:+393890629051';
export const directions = 'https://www.google.com/maps/dir/?api=1&destination=Calidarium%2C+Via+Alberone+2%2C+37042+Caldiero+VR';
export const googleReviews = 'https://www.google.com/maps/search/?api=1&query=Calidarium+Via+Alberone+2+Caldiero';
export const facebook = 'https://www.facebook.com/p/Pizzeria-Ristorante-Calidarium-100054605042326/';
export function openingStatus(date: Date) {
  const parts = new Intl.DateTimeFormat('en-GB', {timeZone: 'Europe/Rome', weekday:'short', hour:'2-digit', minute:'2-digit', month:'2-digit', day:'2-digit', hourCycle:'h23'}).formatToParts(date);
  const get = (type:string) => parts.find(p => p.type === type)?.value ?? '';
  const day = get('weekday');
  const minutes = Number(get('hour')) * 60 + Number(get('minute'));
  const holiday = ['01-01','01-06','04-25','05-01','06-02','08-15','11-01','12-08','12-25','12-26','12-31'].includes(`${get('month')}-${get('day')}`);
  const open = day !== 'Mon' && ((['Tue','Wed','Thu','Fri'].includes(day) && minutes >= 720 && minutes < 840) || (minutes >= 1110 && minutes < 1410));
  return {open, holiday, recommended: ['Sat','Sun'].includes(day) || (minutes >= 1200 && minutes < 1260)};
}
export function pageHead(title:string, description:string) {
 return {meta:[{title},{name:'description',content:description},{property:'og:title',content:title},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]};
}
export const restaurantSchema = {'@context':'https://schema.org','@type':'Restaurant',name:'Calidarium, Pizzeria Ristorante',telephone:'+393890629051',address:{'@type':'PostalAddress',streetAddress:'Via Alberone, 2',addressLocality:'Caldiero',addressRegion:'VR',postalCode:'37042',addressCountry:'IT'},geo:{'@type':'GeoCoordinates',latitude:45.41017,longitude:11.18585},servesCuisine:['Pizza','Italiana','Mediterranea','Pesce','Vegetariana'],priceRange:'10–20 €',openingHoursSpecification:[{'@type':'OpeningHoursSpecification',dayOfWeek:['Tuesday','Wednesday','Thursday','Friday'],opens:'12:00',closes:'14:00'},{'@type':'OpeningHoursSpecification',dayOfWeek:['Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],opens:'18:30',closes:'23:30'}],sameAs:[facebook]};
