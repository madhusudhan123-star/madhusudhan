'use client';
import React from 'react';
// Enable a screenshot after adding the matching file under public/project-previews/.
const screenshotIds: string[] = [];
// Illustrations are used unless a user-supplied, genuine project screenshot is enabled.
export default class Preview extends React.Component<{id:string;name:string},{loaded:boolean;failed:boolean}>{
 state={loaded:false,failed:false};
 render(){const {id,name}=this.props;const {loaded,failed}=this.state;return <div className="project-preview"><div className={`preview-fallback preview-${id}`} aria-hidden="true" style={loaded?{display:'none'}:undefined}><div className="preview-window"><div className="preview-bar"><i/><i/><i/><span>{name}</span></div><div className="preview-content"><div className="preview-sidebar"><b/><b/><b/><b/></div><div className="preview-main"><div className="preview-heading"/>{id==='schedule'?<div className="mini-calendar">{Array.from({length:15},(_,i)=><span key={i}/>)}</div>:id==='team-chat'?<div className="mini-chat"><b/><b/><b/><b/></div>:<div className="mini-panels"><b/><b/><b/><b/></div>}</div></div></div><span className="preview-caption">Conceptual preview</span></div>{!failed&&screenshotIds.includes(id)&&<img className="actual-preview" src={`/project-previews/${id}.webp`} alt={`${name} project screenshot`} loading="lazy" onLoad={()=>this.setState({loaded:true})} onError={()=>this.setState({failed:true})} style={loaded?undefined:{display:'none'}}/>}</div>}
}
