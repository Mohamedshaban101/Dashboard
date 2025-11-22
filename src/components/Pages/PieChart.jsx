import React from 'react'
import Layout from '../Layouts/Layout'
import { ResponsivePie } from '@nivo/pie'
import { Box } from '@mui/material'

const PieChart = () => {
    const data = [
        {
            "id": "css",
            "label": "css",
            "value": 583,
            "color": "hsl(15, 70%, 50%)"
        },
        {
            "id": "javascript",
            "label": "javascript",
            "value": 467,
            "color": "hsl(116, 70%, 50%)"
        },
        {
            "id": "python",
            "label": "python",
            "value": 334,
            "color": "hsl(243, 70%, 50%)"
        },
        {
            "id": "java",
            "label": "java",
            "value": 800,
            "color": "hsl(241, 70%, 50%)"
        },
        {
            "id": "stylus",
            "label": "stylus",
            "value": 245,
            "color": "hsl(48, 70%, 50%)"
        }
    ]
    return (
        <Layout>
            <Box sx={{ height: '75vh' }}>
                <ResponsivePie /* or Pie for fixed dimensions */
                    data={data}
                    margin={{ top: 40, right: 80, bottom: 80, left: 80 }}
                    innerRadius={0.5}
                    padAngle={0.6}
                    cornerRadius={2}
                    activeOuterRadiusOffset={8}
                    arcLinkLabelsSkipAngle={10}
                    arcLinkLabelsTextColor="#333333"
                    arcLinkLabelsThickness={2}
                    arcLinkLabelsColor={{ from: 'color' }}
                    arcLabelsSkipAngle={10}
                    arcLabelsTextColor={{ from: 'color', modifiers: [['darker', 2]] }}
                    legends={[
                        {
                            anchor: 'bottom',
                            direction: 'row',
                            translateY: 56,
                            itemWidth: 100,
                            itemHeight: 18,
                            symbolShape: 'circle'
                        }
                    ]}
                />
            </Box>
        </Layout>
    )
}

export default PieChart