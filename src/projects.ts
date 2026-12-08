import {getCollection} from 'astro:content';
export const base = import.meta.env.BASE_URL.replace(/\/$/,'') + '/';
export const projects = async (locale='ru') => (await getCollection('projects', entry => entry.id.startsWith(locale+'/') && !entry.data.draft)).sort((a,b)=>a.data.order-b.data.order);
export const projectUrl = (id:string) => base+'projects/'+id.slice(3)+'/';
