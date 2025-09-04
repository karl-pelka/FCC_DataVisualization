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
const url='https://raw.githubusercontent.com/freeCodeCamp/ProjectReferenceData/master/global-temperature.json';
let req= new XMLHttpRequest();

let data
let baseT
let values=[];

let heightScale
let widthScale
let xScale
let yScale

const width = 1200;
const height = 600;
const padding=60;

let tooltip = d3.select('#tooltip')
const svg=d3.select('svg');

const drawCanvas=()=>{
  svg.attr('width',width)
  svg.attr('height',height)
}

const createScale=()=>{
  
  let minYear = d3.min(values, (item) => {
        return item['year']
    })
    
    let maxYear = d3.max(values, (item) => {
        return item['year']
    })


  
  xScale= d3.scaleLinear()
            .domain([minYear, maxYear + 1])
            .range([padding,width-padding])
   yScale=d3.scaleTime()
           .domain([new Date(0,0,0,0, 0, 0, 0), new Date(0,12,0,0,0,0,0)])
           .range([height-padding, padding])
            
}

const drawPixels=()=>{
  svg.selectAll('rect')
        .data(values)
        .enter()
        .append('rect')
        .attr('class','cell')
        .attr('fill', (item) => {
            let variance = item['variance']
            if(variance <= -1){
                return 'SteelBlue'
            }else if(variance <= 0){
                return 'LightSteelBlue'
            }else if(variance <= 1){
                return 'Orange'
            }else{
                return 'Crimson'
            }
        })
        .attr('data-year', (item) => {
            return item['year']
        })
        .attr('data-month', (item) => {
            return item['month'] - 1
        })
        .attr('data-temp', (item) => {
            return baseT + item['variance']
        })
        .attr('height', (item)=> {
            return (height - (2 * padding)) / 12
        })
        .attr('y', (item) => {
            return yScale(new Date(0, item['month'], 0, 0, 0, 0, 0))
        })
        .attr('width', (item) => {
            let minYear = d3.min(values, (item) => {
                return item['year']
            })
            
            let maxYear = d3.max(values, (item) => {
                return item['year']
            })

            let yearCount = maxYear - minYear

            return (width - (2 * padding)) / yearCount
        })
        .attr('x', (item) => {
            return xScale(item['year'])
        })
        .on('mouseover', (item) => {
            tooltip.transition()
                .style('visibility', 'visible')
            
            let monthNames = ["January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"
            ]
        
            tooltip.text(item['year'] + ' ' + monthNames[item['month'] -1 ] + ' : ' + item['variance'])

            tooltip.attr('data-year', item['year'])
        })
        .on('mouseout', (item) => {
            tooltip.transition()
                .style('visibility', 'hidden')
        })
}

const createAxes=()=>{
  
  let xAxis=d3.axisBottom(xScale)
              .tickFormat(d3.format('d'))
       svg.append('g').call(xAxis)
              .attr('id', 'x-axis')
              .attr('transform', 'translate(0,'+(height-padding)+')' )
  let yAxis=d3.axisLeft(yScale)
              .tickFormat(d3.timeFormat('%B'))
  svg.append('g')
     .call(yAxis)
     .attr('id', 'y-axis')
     .attr('transform', 'translate('+(padding)+',0)' )
}

req.open('GET', url, true)
req.onload = () =>{
  data=JSON.parse(req.responseText);
  baseT=data['baseTemperature'];
  values=data['monthlyVariance'];
  drawCanvas();
  createScale();
  drawPixels();
  createAxes();
}
req.send()
