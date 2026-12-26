import type { Kit } from '../../core/kit'
import { pen } from './press'
import { head } from './stallion'

// One croup growing a second neck, rather than two horses racing abreast.
export function backward(k:Kit) {
  const {mark:m}=pen(k)
  m('ink',528,212,668,98,731,61,809,57,853,117,807,163,786,220,704,271,591,265)
  m('bone',572,199,717,93,757,82,732,118,679,138,707,138,636,180)
  m('red',648,191,776,105,742,176,690,207)
  m('g2',784,174,765,225,701,249,747,200)
  m('ink',768,57,666,4,599,40,445,4,548,66,479,64,599,98,430,131,670,105)
  m('red',749,59,659,30,609,57,506,30,604,80)
  m('bone',714,82,580,83,648,91)
  k.at(0,0,12).local(()=>head(k))
}

// An inverted shoe sticks out of the mane, drawn with the same ferrule
// as the extra leg so that its identity survives a small phone screen.
export function stray(k:Kit) {
  const {mark:m}=pen(k)
  m('ink',438,140,395,43,411,-42,385,-65,382,-121,475,-121,465,-67,442,-45,449,13,495,56,484,118)
  m('red',427,25,430,-56,448,-71,418,-78,413,46,461,91)
  m('bone',392,-114,466,-114,463,-101,394,-100)
  m('g3',403,-91,451,-93,417,-77,433,-61)
}

export function fifth(k:Kit) {
  const {mark:m}=pen(k)
  m('ink',437,305,507,311,579,413,556,466,508,533,503,555,499,584,420,584,451,543,461,522,488,431,463,402)
  m('bone',450,313,501,318,566,414,540,471,496,536,480,548,469,536,500,425,466,369)
  m('red',456,315,499,320,552,409,535,455,493,532,474,534,509,421,487,398)
  m('ink',485,360,545,414,493,485,524,429)
  m('red',444,572,468,544,490,546,493,576)
  m('bone',431,579,497,574,496,581,427,581)
  m('bone',469,542,487,544,462,555)
}

export function correction(k:Kit, up:boolean) {
  const {mark:m}=pen(k)
  if (up) {
    m('ink',388,573,453,469,622,316,598,386,470,511)
    m('bone',395,564,459,468,614,329,592,386,470,505)
    m('red',400,556,461,470,609,337,587,385,467,501)
    m('red',455,534,654,306,557,430)
  } else {
    m('ink',389,343,473,376,653,562,571,525)
    m('bone',398,350,473,382,638,550,572,519)
    m('red',406,355,469,385,628,542,573,515)
    m('red',435,351,585,489,558,445)
  }
}

// The steel toe bites into three perforations. Keep the point of contact
// visible a moment after the spray has dispersed.
export function bite(k:Kit) {
  const {mark:m}=pen(k)
  m('ink',611,567,652,573,666,598,722,599,744,563,778,557,753,616,635,617)
  m('bone',623,576,649,582,659,604,727,604,748,569,764,567,745,611,642,611)
  m('red',630,580,647,586,657,607,730,607,751,575,757,573,741,611,644,611)
  for(const x of [646,690,734]){
    m('ink',x-13,611,x+14,611,x+6,640,x,651,x-11,641)
    m('red',x-8,612,x+8,612,x,641)
  }
}

export function shower(k:Kit) {
  const {mark:m}=pen(k)
  for(const side of [-1,1]){
    for(let j=0;j<6;j++){
      const x=690+side*45, y=598, u=side*(92+((27*j)%113)), v=j*18+4
      m('ink',x,y,x+u,y-v-12,x+u*.62,y-v*.45)
      m(j%2?'bone':'red',x,y-2,x+u*.91,y-v-7,x+u*.64,y-v*.51)
      m('ink',x+u-12,y-v-23,x+u+12,y-v-11,x+u+24,y-v-32)
    }
  }
}
