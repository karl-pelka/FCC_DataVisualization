let placeURL = 'https://cdn.freecodecamp.org/testable-projects-fcc/data/choropleth_map/counties.json'
let degreeURL = 'https://cdn.freecodecamp.org/testable-projects-fcc/data/choropleth_map/for_user_education.json'

let placeData
let degreeData

const width = 1000;
const height = 600;
const padding=60;

let tooltip = d3.select('#tooltip')
const svg=d3.select('svg');

const drawCanvas=()=>{
  svg.attr('width',width)
  svg.attr('height',height)
}

let drawMap = () => {
 
    svg.selectAll('path')
            .data(placeData)
            .enter()
            .append('path')
            .attr('d', d3.geoPath())
            .attr('class', 'county')
            .attr('fill', (placeItem) => {
                let id = placeItem['id']
                let county = degreeData.find((item) => {
                    return item['fips'] === id
                })
                let percentage = county['bachelorsOrHigher']
                if(percentage <= 15){
                    return 'tomato'
                }else if(percentage <= 30){
                    return 'orange'
                }else if(percentage <= 45){
                    return 'lightgreen'
                }else{
                    return 'limegreen'
                }
            })
            .attr('data-fips', (placeItem) => {
                return placeItem['id']
            })
            .attr('data-education', (placeItem) => {
                let id = placeItem['id']
                let county = degreeData.find((item) => {
                    return item['fips'] === id
                })
                let percentage = county['bachelorsOrHigher']
                return percentage
            })
            .on('mouseover', (placeItem)=> {
                tooltip.transition()
                    .style('visibility', 'visible')

                let id = placeItem['id']
                let county = degreeData.find((item) => {
                    return item['fips'] === id
                })

                tooltip.text(county['fips'] + ' - ' + county['area_name'] + ', ' +
                    county['state'] + ' : ' + county['bachelorsOrHigher'] + '%')

                tooltip.attr('data-education', county['bachelorsOrHigher'] )
            })
            .on('mouseout', (countyDataItem) => {
                tooltip.transition()
                    .style('visibility', 'hidden')
            })
}

d3.json(placeURL).then(
    (data, error) => {
        if(error){
            console.log(log)
        }else{
            placeData = topojson.feature(data, data.objects.counties).features

            d3.json(degreeURL).then(
                (data, error) => {
                    if(error){
                        console.log(error)
                    }else{
                        degreeData = data
                        drawCanvas()
                        drawMap()
                    }
                }
            )
        }
    }
)
