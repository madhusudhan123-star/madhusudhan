import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { caseStudies } from '../../../lib/content';
import CaseArticle from '../../../components/case-article';

export const dynamicParams=false;
export function generateStaticParams(){return caseStudies.map(s=>({slug:s.id}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const study=caseStudies.find(s=>s.id===slug);return {title:study?`${study.title} | Madhu Sudhan`:'Selected Work | Madhu Sudhan',description:study?.lead};}
export default async function StudyPage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const study=caseStudies.find(s=>s.id===slug);if(!study)notFound();return <CaseArticle slug={study.id}/>;}
