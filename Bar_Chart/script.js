// !! IMPORTANT README:

// You may add additional external JS and CSS as needed to complete the project, however the current external resource MUST remain in place for the tests to work. BABEL must also be left in place.

/***********
INSTRUCTIONS:
  - Select the project you would
    like to complete from the dropdown
    menu.
  - Click the "RUN TESTS" button to
    run the tests against the blank
    pen.
  - Click the "TESTS" button to see
    the individual test cases.
    (should all be failing at first)
  - Start coding! As you fulfill each
    test case, you will see them go
    from red to green.
  - As you start to build out your
    project, when tests are failing,
    you should get helpful errors
    along the way!
    ************/

// PLEASE NOTE: Adding global style rules using the * selector, or by adding rules to body {..} or html {..}, or to all elements within body or html, i.e. h1 {..}, has the potential to pollute the test suite's CSS. Try adding: * { color: red }, for a quick example!

// Once you have read the above messages, you can delete all comments.
const url='https://raw.githubusercontent.com/freeCodeCamp/ProjectReferenceData/master/GDP-data.json';
let req= new XMLHttpRequest();

let data
let values=[];

let heightScale
let widthScale
let xScale
let yScale

const width = 800;
const height = 600;
const padding=40;

const svg=d3.select('svg');

const drawCanvas=()=>{
  svg.attr('width',width)
  svg.attr('height',height)
}

let createScale=()=>{
  heightScale=d3.scaleLinear()
                .domain([0,d3.max(values, (item) => {return item[1]})])
                .range([0,height-(2*padding)])
  widthScale=d3.scaleLinear()
               .domain([0,values.length-1])
               .range([padding,width-padding])
  let dates= values.map((item)=>{
    return new Date(item[0])
  })
  xScale=d3.scaleTime()
          .domain([d3.min(dates),d3.max(dates)])
          .range([padding,width-padding])
  yScale=d3.scaleLinear()
           .domain([0,d3.max(values, (item)=>{return item[1]})])
           .range([height-padding, padding])
  
}

let drawBars = () =>{

  let tooltip = d3.select('body')
                  .append('div')
                  .attr('id', 'tooltip')
                  .style('visibility', 'hidden')
                  .style('width', 'auto')
                  .style('height', 'auto')

  svg.selectAll('rect')
     .data(values)
     .enter()
     .append('rect')
     .attr('class', 'bar')
     .attr('width', (width-(2*padding))/values.length)
     .attr('data-date', (item)=>{return item[0]})
     .attr('data-gdp', (item)=>{return item[1]})
     .attr('height', (item)=>heightScale(item[1]))
     .attr('x', (item, index)=>{return widthScale(index)})
     .attr('y', (item)=>{return (height-padding)-heightScale(item[1])})
     .on('mouseover', (item)=>{tooltip.transition()
                      .style('visibility', 'visible')
         document.querySelector('#tooltip').setAttribute('data-date',item[0])
         tooltip.text(item[0])})
     .on('mouseout', (item)=>{tooltip.transition()
                       .style('visibility','hidden')})
}

let createAxes = () =>{
  let xAxis=d3.axisBottom(xScale)
  svg.append('g')
     .call(xAxis)
     .attr('id', 'x-axis')
     .attr('transform', 'translate(0,'+(height-padding)+')' )
  let yAxis=d3.axisLeft(yScale)
  svg.append('g')
     .call(yAxis)
     .attr('id', 'y-axis')
     .attr('transform', 'translate('+(padding)+',0)' )
}

req.open('GET', url, true)
req.onload = () =>{
  data=JSON.parse(req.responseText);
  values=data.data;
  drawCanvas();
  createScale();
  drawBars();
  createAxes();
}
req.send()
