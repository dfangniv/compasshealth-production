'use client'
import Link from 'next/link';
import React, { useState, useEffect, useRef, useCallback } from "react";
import dynamic from "next/dynamic";
import SpriteText from 'three-spritetext';
import * as TWEEN from '@tweenjs/tween.js';
import gdata from '@/public/backgrounddata/processed_whole_graph3_gephi.json';
import { Plus, Minus, Maximize } from 'iconoir-react';
import NodeList from "../../../components/ui/node_list";

const ForceGraph2D = dynamic(() => import('react-force-graph-2d'), { ssr: false });

export default function GraphPage() {
  const fgRef = useRef();
  const [forceGraphLoaded, setForceGraphLoaded] = useState(false);
  const scrollRef = useRef();

  function getindex(label) {
    switch (label) {
      case 'Herb':
        return 0;
      case 'Herb_ingredient':
        return 1;
      case 'Disease':
        return 2;
      case 'Formula':
        return 3;
      case 'Symptom':
        return 4;
      case 'TCM_symptom':
        return 5;
      case 'Syndrome':
        return 6;
      case 'protein':
        return 7;
      case 'symptom':
        return 8;
      case 'drug':
        return 9;
    }
  }

  const nodecolors=[
    {
      color: 'rgba(205,170,125,0.9)',
      transparent: true,
      opacity: 0.75,
      showName:"Herb_pinyin_name",
    },
    {
      color: 'rgba(0,0,0,0.9)',
      transparent: true,
      opacity: 0.75,
      showName:"Ingredient_formula",
    },
    {
      color: 'rgba(194,28,56,0.9)',
      transparent: true,
      opacity: 0.75,
      showName:"Disease_name",
    },
    {
      color: 'rgba(153,255,153,0.9)',
      transparent: true,
      opacity: 0.75,
      showName:"拼音",
    },
    {
      color: 'rgba(255,179,138,0.9)',
      transparent: true,
      opacity: 0.75,
      showName:"Symptom_name",
    },
    {
      color: 'rgba(116,181,230,0.9)',
      transparent: true,
      opacity: 0.75,
      showName:"Symptom_pinYin",
    },
    {
      color: 'rgba25,131,201,0.9)',
      transparent: true,
      opacity: 0.75,
      showName:"Syndrome_PinYin",
    },
    {
      color: 'rgba(255,241,58,0.9)',
      transparent: true,
      opacity: 0.75,
      showName:"Gene_Name",
    },
    {
      color: 'rgba(118,255,251,0.9)',
      transparent: true,
      opacity: 0.75,
      showName:"Node_id",
    },
    {
      color: 'rgba(229,78,208,0.9)',
      transparent: true,
      opacity: 0.75,
      showName:"Name",
    },
  
  ]

  return (
    <section className="bg-gradient-to-b from-gray-100 to-white">
      <div>
        <ForceGraph2D
          ref={fgRef}
          className="overview"
          graphData={gdata}
          linkColor={link => nodecolors[getindex(link.tlabel)]['color']}
          linkWidth={0.3}
          nodeColor={node => nodecolors[getindex(node['label'])]['color']}
          nodeVal={node => node['size'] * 4}
          nodeLabel={node => node['Name']}
          enableNodeDrag={false}
          backgroundColor='#373737'
          cooldownTicks={1}
          linkCurvature={0.3}
          onEngineStop={() => fgRef.current && fgRef.current.zoomToFit(70, 300)}     
        />
      </div>

      <div className="overview-legend" data-aos="zoom-y-out" data-aos-delay="700">
        <NodeList />
      </div>

      <div className="overview-bottom-text" data-aos="zoom-y-out" data-aos-delay="850">
        <h6>Abbreviation:</h6>
        <h6>TCM: Traditional Chinese Medicine</h6>
        <h6>UMLS: Unified Medical Language System</h6>
        <h6>CP: Chinese Pharmacopoeia</h6>
      </div>
    </section>
  );
}