import React from 'react'
import Layout from '../Layouts/Layout'
import { ResponsiveBar } from '@nivo/bar'
import { Box } from '@mui/material'
const BarChart = () => {
    const data = [
        {
            "country": "AD",
            "hot dog": 81,
            "burger": 31,
            "sandwich": 83,
            "kebab": 10,
            "fries": 60,
            "donut": 17
        },
        {
            "country": "AE",
            "hot dog": 152,
            "burger": 43,
            "sandwich": 124,
            "kebab": 43,
            "fries": 137,
            "donut": 142
        },
        {
            "country": "AF",
            "hot dog": 36,
            "burger": 195,
            "sandwich": 198,
            "kebab": 108,
            "fries": 144,
            "donut": 31
        },
        {
            "country": "AG",
            "hot dog": 3,
            "burger": 58,
            "sandwich": 190,
            "kebab": 141,
            "fries": 47,
            "donut": 140
        },
        {
            "country": "AI",
            "hot dog": 162,
            "burger": 84,
            "sandwich": 59,
            "kebab": 160,
            "fries": 67,
            "donut": 111
        },
        {
            "country": "AL",
            "hot dog": 192,
            "burger": 159,
            "sandwich": 28,
            "kebab": 115,
            "fries": 12,
            "donut": 4
        },
        {
            "country": "AM",
            "hot dog": 105,
            "burger": 194,
            "sandwich": 33,
            "kebab": 44,
            "fries": 128,
            "donut": 0
        }
    ]
    return (
        <Layout>
            <Box sx={{ height: '75vh' }}>
                <ResponsiveBar
                    data={data}
                    keys={
                        ['hot dog' , 'burger' , 'sandwich' , 'kebab' , 'fries' , 'donut']
                    }
                    indexBy="country"
                    labelSkipWidth={12}
                    labelSkipHeight={12}
                    legends={[
                        {
                            dataFrom: 'keys',
                            anchor: 'bottom-right',
                            direction: 'column',
                            translateX: 120,
                            itemsSpacing: 3,
                            itemWidth: 100,
                            itemHeight: 16
                        }
                    ]}
                    axisBottom={{ legend: 'country (indexBy)', legendOffset: 32 }}
                    axisLeft={{ legend: 'food', legendOffset: -40 }}
                    margin={{ top: 50, right: 130, bottom: 50, left: 60 }}
                />
            </Box>
        </Layout>
    )
}

export default BarChart