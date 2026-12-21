/* Replace this fictional placeholder data to create your own scenario. */
window.SCENARIO = {
  title: "The Things That Never Were — Showcase",
  briefing: {
    date: "AUTUMN • 1972",
    title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    lead: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.",
    body: "Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Donec sed odio dui. Aenean lacinia bibendum nulla sed consectetur."
  },
  candidates: [
    {id:"north", name:"Candidate A", party:"PARTY ALPHA", role:"THE INCUMBENT", bio:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante.", base:50, color:"#8d3d39"},
    {id:"south", name:"Candidate B", party:"PARTY BETA", role:"THE CHALLENGER", bio:"Sed posuere consectetur est at lobortis. Maecenas faucibus mollis interdum.", base:50, color:"#4b6178"}
  ],
  states: [
    {name:"Northland", lean:2.2, ev:64},{name:"Eastvale", lean:-1.8, ev:59},
    {name:"Westford", lean:0.7, ev:52},{name:"Southport", lean:-2.5, ev:61},
    {name:"Lakeview", lean:1.4, ev:56},{name:"Pine Ridge", lean:-0.4, ev:48},
    {name:"Cedar", lean:3.1, ev:71},{name:"Fairmont", lean:-1.1, ev:64},
    {name:"Red Valley", lean:0.2, ev:65}
  ],
  weeks: [
    {title:"A Question of Direction", category:"THE OPENING WEEK", dispatch:"Lorem ipsum dolor sit amet, consectetur adipiscing elit.", description:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.", choices:[
      {text:"Lorem ipsum dolor sit amet, consectetur adipiscing elit.",effect:2.2,feedback:"Lorem ipsum dolor sit amet. Integer posuere erat a ante."},
      {text:"Praesent commodo cursus magna, vel scelerisque nisl consectetur.",effect:0.5,feedback:"Lorem ipsum dolor sit amet. Maecenas faucibus mollis interdum."},
      {text:"Donec sed odio dui. Aenean lacinia bibendum nulla.",effect:-1.7,feedback:"Lorem ipsum dolor sit amet. Sed posuere consectetur est."}]},
    {title:"The Public Mood",category:"PUBLIC APPEARANCE",dispatch:"Vestibulum id ligula porta felis euismod semper.",description:"Cras mattis consectetur purus sit amet fermentum. Donec ullamcorper nulla non metus auctor fringilla.",choices:[
      {text:"Aenean eu leo quam. Pellentesque ornare sem lacinia.",effect:1.8,feedback:"Lorem ipsum dolor sit amet. (+1.8)"},
      {text:"Nullam quis risus eget urna mollis ornare vel eu leo.",effect:0.2,feedback:"Lorem ipsum dolor sit amet. (+0.2)"},
      {text:"Maecenas sed diam eget risus varius blandit sit amet.",effect:-1.5,feedback:"Lorem ipsum dolor sit amet. (-1.5)"}]},
    {title:"Behind Closed Doors",category:"CAMPAIGN ORGANIZATION",dispatch:"Integer posuere erat a ante venenatis dapibus posuere velit aliquet.",description:"Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Curabitur blandit tempus porttitor.",choices:[
      {text:"Vestibulum id ligula porta felis euismod semper.",effect:1.3,feedback:"Lorem ipsum dolor sit amet. (+1.3)"},
      {text:"Etiam porta sem malesuada magna mollis euismod.",effect:0.1,feedback:"Lorem ipsum dolor sit amet. (+0.1)"},
      {text:"Donec sed odio dui. Nulla vitae elit libero.",effect:-1.2,feedback:"Lorem ipsum dolor sit amet. (-1.2)"}]},
    {title:"A Nation Divided",category:"THE CAMPAIGN MESSAGE",dispatch:"Sed posuere consectetur est at lobortis.",description:"Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh.",choices:[
      {text:"Fusce dapibus, tellus ac cursus commodo.",effect:2.0,feedback:"Lorem ipsum dolor sit amet. (+2.0)"},
      {text:"Donec id elit non mi porta gravida at eget metus.",effect:0.3,feedback:"Lorem ipsum dolor sit amet. (+0.3)"},
      {text:"Nulla vitae elit libero, a pharetra augue.",effect:-1.7,feedback:"Lorem ipsum dolor sit amet. (-1.7)"}]},
    {title:"The Final Stretch",category:"THE LAST DAYS",dispatch:"Maecenas faucibus mollis interdum.",description:"Nullam quis risus eget urna mollis ornare vel eu leo. Cras justo odio, dapibus ac facilisis in.",choices:[
      {text:"Lorem ipsum dolor sit amet, consectetur adipiscing elit.",effect:1.9,feedback:"Lorem ipsum dolor sit amet. (+1.9)"},
      {text:"Integer posuere erat a ante venenatis.",effect:0.2,feedback:"Lorem ipsum dolor sit amet. (+0.2)"},
      {text:"Maecenas faucibus mollis interdum.",effect:-1.6,feedback:"Lorem ipsum dolor sit amet. (-1.6)"}]},
    {title:"Election Eve",category:"THE FINAL DECISION",dispatch:"Aenean lacinia bibendum nulla sed consectetur.",description:"Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Donec ullamcorper nulla non metus auctor fringilla.",choices:[
      {text:"Cras mattis consectetur purus sit amet fermentum.",effect:1.5,feedback:"Lorem ipsum dolor sit amet. (+1.5)"},
      {text:"Aenean eu leo quam. Pellentesque ornare sem.",effect:0.2,feedback:"Lorem ipsum dolor sit amet. (+0.2)"},
      {text:"Sed posuere consectetur est at lobortis.",effect:-1.3,feedback:"Lorem ipsum dolor sit amet. (-1.3)"}]}
  ]
};
