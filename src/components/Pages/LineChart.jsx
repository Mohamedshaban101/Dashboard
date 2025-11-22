import React from 'react'
import Layout from '../Layouts/Layout'
import { Box } from '@mui/material'
import { ResponsiveLine } from '@nivo/line'

const LineChart = () => {
    const data = [
        {
            "id": "germany",
            "data": [
                {
                    "x": "plane",
                    "y": 212
                },
                {
                    "x": "helicopter",
                    "y": 120
                },
                {
                    "x": "boat",
                    "y": 95
                },
                {
                    "x": "train",
                    "y": 134
                },
                {
                    "x": "subway",
                    "y": 189
                },
                {
                    "x": "bus",
                    "y": 103
                },
                {
                    "x": "car",
                    "y": 29
                },
                {
                    "x": "moto",
                    "y": 271
                },
                {
                    "x": "bicycle",
                    "y": 173
                },
                {
                    "x": "horse",
                    "y": 186
                },
                {
                    "x": "skateboard",
                    "y": 18
                },
                {
                    "x": "others",
                    "y": 165
                }
            ]
        },
        {
            "id": "norway",
            "data": [
                {
                    "x": "plane",
                    "y": 172
                },
                {
                    "x": "helicopter",
                    "y": 153
                },
                {
                    "x": "boat",
                    "y": 129
                },
                {
                    "x": "train",
                    "y": 230
                },
                {
                    "x": "subway",
                    "y": 232
                },
                {
                    "x": "bus",
                    "y": 46
                },
                {
                    "x": "car",
                    "y": 288
                },
                {
                    "x": "moto",
                    "y": 147
                },
                {
                    "x": "bicycle",
                    "y": 213
                },
                {
                    "x": "horse",
                    "y": 88
                },
                {
                    "x": "skateboard",
                    "y": 98
                },
                {
                    "x": "others",
                    "y": 256
                }
            ]
        }
    ]
    return (
        <Layout>
            <Box sx={{ height: '75vh' }}>
                <ResponsiveLine /* or Line for fixed dimensions */
                    data={data}
                    margin={{ top: 50, right: 110, bottom: 50, left: 60 }}
                    yScale={{ type: 'linear', min: 'auto', max: 'auto', stacked: true, reverse: false }}
                    axisBottom={{ legend: 'transportation', legendOffset: 36 }}
                    axisLeft={{ legend: 'count', legendOffset: -40 }}
                    pointSize={10}
                    pointColor={{ theme: 'background' }}
                    pointBorderWidth={2}
                    pointBorderColor={{ from: 'seriesColor' }}
                    pointLabelYOffset={-12}
                    enableTouchCrosshair={true}
                    useMesh={true}
                    legends={[
                        {
                            anchor: 'bottom-right',
                            direction: 'column',
                            translateX: 100,
                            itemWidth: 80,
                            itemHeight: 22,
                            symbolShape: 'circle'
                        }
                    ]}
                />
            </Box>
        </Layout>
    )
}

export default LineChart