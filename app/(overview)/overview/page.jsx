'use client'
import Link from 'next/link';
import React, { useState, useEffect, useRef, useCallback } from "react";
import dynamic from "next/dynamic";
import SpriteText from 'three-spritetext';
import * as TWEEN from '@tweenjs/tween.js';
import gdata from '@/public/backgrounddata/processed_whole_graph3_gephi.json';
import { Plus, Minus, Maximize } from 'iconoir-react';
import NodeList from "../../../components/ui/node_list";
import useElementSize from '@/components/utils/use-element-size';

const ForceGraph2D = dynamic(() => import('react-force-graph-2d'), { ssr: false });

export default function GraphPage() {
  const fgRef = useRef();
  const [forceGraphLoaded, setForceGraphLoaded] = useState(false);
  const scrollRef = useRef();
  const [graphContainerRef, graphSize] = useElementSize();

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
    <section className="overview-page bg-gradient-to-b from-gray-100 to-white">
      <div ref={graphContainerRef} className="overview-graph-container">
        {graphSize.width > 0 && graphSize.height > 0 && (
        <ForceGraph2D
          ref={fgRef}
          className="overview"
          width={graphSize.width}
          height={graphSize.height}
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
        )}
      </div>

      <div className="graph-support-grid overview-support-grid">
        <section className="graph-legend-panel" aria-labelledby="overview-legend-title" data-aos="zoom-y-out" data-aos-delay="700">
          <h2 id="overview-legend-title" className="graph-panel-heading">Node legend</h2>
          <NodeList />
        </section>
        <section className="graph-help-panel" aria-labelledby="overview-help-title" data-aos="zoom-y-out" data-aos-delay="850">
          <h2 id="overview-help-title" className="graph-panel-heading">Graph help</h2>
          <p>Drag to pan. Scroll to zoom. Hover over a node to read its name.</p>
          <div className="graph-abbreviations">
            <span><strong>TCM:</strong> Traditional Chinese Medicine</span>
            <span><strong>UMLS:</strong> Unified Medical Language System</span>
            <span><strong>CP:</strong> Chinese Pharmacopoeia</span>
          </div>
        </section>
      </div>
    </section>
  );
}
