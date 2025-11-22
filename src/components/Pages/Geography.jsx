import React from 'react'
import Layout from '../Layouts/Layout'
import { Box } from '@mui/material'
import { ResponsiveChoropleth } from '@nivo/geo'
import {geo} from './world_countries';
const Geography = () => {
    const data = [
        {
            "id": "AFG",
            "value": 827938
        },
        {
            "id": "AGO",
            "value": 273623
        },
        {
            "id": "ALB",
            "value": 562419
        },
        {
            "id": "ARE",
            "value": 453490
        },
        {
            "id": "ARG",
            "value": 410523
        },
        {
            "id": "ARM",
            "value": 973788
        },
        {
            "id": "ATA",
            "value": 78842
        },
        {
            "id": "ATF",
            "value": 873741
        },
        {
            "id": "AUT",
            "value": 495379
        },
        {
            "id": "AZE",
            "value": 254270
        },
        {
            "id": "BDI",
            "value": 159735
        },
        {
            "id": "BEL",
            "value": 154535
        },
        {
            "id": "BEN",
            "value": 428560
        },
        {
            "id": "BFA",
            "value": 189999
        },
        {
            "id": "BGD",
            "value": 693182
        },
        {
            "id": "BGR",
            "value": 2383
        },
        {
            "id": "BHS",
            "value": 479034
        },
        {
            "id": "BIH",
            "value": 414392
        },
        {
            "id": "BLR",
            "value": 254608
        },
        {
            "id": "BLZ",
            "value": 705103
        },
        {
            "id": "BOL",
            "value": 411034
        },
        {
            "id": "BRN",
            "value": 373813
        },
        {
            "id": "BTN",
            "value": 735934
        },
        {
            "id": "BWA",
            "value": 231322
        },
        {
            "id": "CAF",
            "value": 441261
        },
        {
            "id": "CAN",
            "value": 425917
        },
        {
            "id": "CHE",
            "value": 756901
        },
        {
            "id": "CHL",
            "value": 329225
        },
        {
            "id": "CHN",
            "value": 976726
        },
        {
            "id": "CIV",
            "value": 809759
        },
        {
            "id": "CMR",
            "value": 564329
        },
        {
            "id": "COG",
            "value": 999609
        },
        {
            "id": "COL",
            "value": 255484
        },
        {
            "id": "CRI",
            "value": 132236
        },
        {
            "id": "CUB",
            "value": 700990
        },
        {
            "id": "-99",
            "value": 690979
        },
        {
            "id": "CYP",
            "value": 10382
        },
        {
            "id": "CZE",
            "value": 946342
        },
        {
            "id": "DEU",
            "value": 973722
        },
        {
            "id": "DJI",
            "value": 838798
        },
        {
            "id": "DNK",
            "value": 919908
        },
        {
            "id": "DOM",
            "value": 819574
        },
        {
            "id": "DZA",
            "value": 815794
        },
        {
            "id": "ECU",
            "value": 947204
        },
        {
            "id": "EGY",
            "value": 987868
        },
        {
            "id": "ERI",
            "value": 780325
        },
        {
            "id": "ESP",
            "value": 281444
        },
        {
            "id": "EST",
            "value": 299502
        },
        {
            "id": "ETH",
            "value": 768804
        },
        {
            "id": "FIN",
            "value": 529054
        },
        {
            "id": "FJI",
            "value": 422695
        },
        {
            "id": "FLK",
            "value": 359970
        },
        {
            "id": "FRA",
            "value": 800130
        },
        {
            "id": "GAB",
            "value": 313627
        },
        {
            "id": "GBR",
            "value": 881599
        },
        {
            "id": "GEO",
            "value": 954813
        },
        {
            "id": "GHA",
            "value": 99736
        },
        {
            "id": "GIN",
            "value": 182899
        },
        {
            "id": "GMB",
            "value": 947614
        },
        {
            "id": "GNB",
            "value": 636405
        },
        {
            "id": "GNQ",
            "value": 212409
        },
        {
            "id": "GRC",
            "value": 307230
        },
        {
            "id": "GTM",
            "value": 13133
        },
        {
            "id": "GUY",
            "value": 947498
        },
        {
            "id": "HND",
            "value": 253994
        },
        {
            "id": "HRV",
            "value": 451028
        },
        {
            "id": "HTI",
            "value": 336211
        },
        {
            "id": "HUN",
            "value": 614678
        },
        {
            "id": "IDN",
            "value": 203493
        },
        {
            "id": "IND",
            "value": 306480
        },
        {
            "id": "IRL",
            "value": 768192
        },
        {
            "id": "IRN",
            "value": 250876
        },
        {
            "id": "IRQ",
            "value": 208842
        },
        {
            "id": "ISL",
            "value": 799365
        },
        {
            "id": "ISR",
            "value": 298794
        },
        {
            "id": "ITA",
            "value": 977266
        },
        {
            "id": "JAM",
            "value": 345023
        },
        {
            "id": "JOR",
            "value": 197970
        },
        {
            "id": "JPN",
            "value": 577415
        },
        {
            "id": "KAZ",
            "value": 396111
        },
        {
            "id": "KEN",
            "value": 758472
        },
        {
            "id": "KGZ",
            "value": 174033
        },
        {
            "id": "KHM",
            "value": 522026
        },
        {
            "id": "OSA",
            "value": 812240
        },
        {
            "id": "KWT",
            "value": 320245
        },
        {
            "id": "LAO",
            "value": 811114
        },
        {
            "id": "LBN",
            "value": 489491
        },
        {
            "id": "LBR",
            "value": 304541
        },
        {
            "id": "LBY",
            "value": 954781
        },
        {
            "id": "LKA",
            "value": 122279
        },
        {
            "id": "LSO",
            "value": 135751
        },
        {
            "id": "LTU",
            "value": 3971
        },
        {
            "id": "LUX",
            "value": 678557
        },
        {
            "id": "LVA",
            "value": 14228
        },
        {
            "id": "MAR",
            "value": 161185
        },
        {
            "id": "MDA",
            "value": 515497
        },
        {
            "id": "MDG",
            "value": 954796
        },
        {
            "id": "MEX",
            "value": 612234
        },
        {
            "id": "MKD",
            "value": 835342
        },
        {
            "id": "MLI",
            "value": 989723
        },
        {
            "id": "MMR",
            "value": 238485
        },
        {
            "id": "MNE",
            "value": 929325
        },
        {
            "id": "MNG",
            "value": 917913
        },
        {
            "id": "MOZ",
            "value": 846477
        },
        {
            "id": "MRT",
            "value": 292310
        },
        {
            "id": "MWI",
            "value": 646222
        },
        {
            "id": "MYS",
            "value": 256910
        },
        {
            "id": "NAM",
            "value": 650034
        },
        {
            "id": "NCL",
            "value": 879197
        },
        {
            "id": "NER",
            "value": 636981
        },
        {
            "id": "NGA",
            "value": 695505
        },
        {
            "id": "NIC",
            "value": 116633
        },
        {
            "id": "NLD",
            "value": 132065
        },
        {
            "id": "NOR",
            "value": 695190
        },
        {
            "id": "NPL",
            "value": 416518
        },
        {
            "id": "NZL",
            "value": 597105
        },
        {
            "id": "OMN",
            "value": 590768
        },
        {
            "id": "PAK",
            "value": 433906
        },
        {
            "id": "PAN",
            "value": 87581
        },
        {
            "id": "PER",
            "value": 337044
        },
        {
            "id": "PHL",
            "value": 157527
        },
        {
            "id": "PNG",
            "value": 890465
        },
        {
            "id": "POL",
            "value": 717786
        },
        {
            "id": "PRI",
            "value": 805162
        },
        {
            "id": "PRT",
            "value": 263903
        },
        {
            "id": "PRY",
            "value": 192471
        },
        {
            "id": "QAT",
            "value": 78041
        },
        {
            "id": "ROU",
            "value": 183088
        },
        {
            "id": "RUS",
            "value": 581323
        },
        {
            "id": "RWA",
            "value": 488379
        },
        {
            "id": "ESH",
            "value": 817362
        },
        {
            "id": "SAU",
            "value": 30482
        },
        {
            "id": "SDN",
            "value": 59046
        },
        {
            "id": "SDS",
            "value": 996726
        },
        {
            "id": "SEN",
            "value": 2466
        },
        {
            "id": "SLB",
            "value": 929860
        },
        {
            "id": "SLE",
            "value": 867129
        },
        {
            "id": "SLV",
            "value": 297647
        },
        {
            "id": "ABV",
            "value": 988968
        },
        {
            "id": "SOM",
            "value": 916726
        },
        {
            "id": "SRB",
            "value": 19438
        },
        {
            "id": "SUR",
            "value": 493335
        },
        {
            "id": "SVK",
            "value": 852931
        },
        {
            "id": "SVN",
            "value": 194879
        },
        {
            "id": "SWZ",
            "value": 950462
        },
        {
            "id": "SYR",
            "value": 333677
        },
        {
            "id": "TCD",
            "value": 978788
        },
        {
            "id": "TGO",
            "value": 874234
        },
        {
            "id": "THA",
            "value": 988202
        },
        {
            "id": "TJK",
            "value": 571848
        },
        {
            "id": "TKM",
            "value": 864271
        },
        {
            "id": "TLS",
            "value": 9103
        },
        {
            "id": "TTO",
            "value": 276186
        },
        {
            "id": "TUN",
            "value": 402697
        },
        {
            "id": "TUR",
            "value": 257254
        },
        {
            "id": "TWN",
            "value": 137872
        },
        {
            "id": "TZA",
            "value": 422853
        },
        {
            "id": "UGA",
            "value": 940095
        },
        {
            "id": "UKR",
            "value": 196589
        },
        {
            "id": "URY",
            "value": 712641
        },
        {
            "id": "USA",
            "value": 825207
        },
        {
            "id": "UZB",
            "value": 756780
        },
        {
            "id": "VEN",
            "value": 309383
        },
        {
            "id": "VNM",
            "value": 614454
        },
        {
            "id": "VUT",
            "value": 452960
        },
        {
            "id": "PSE",
            "value": 567647
        },
        {
            "id": "YEM",
            "value": 380125
        },
        {
            "id": "ZAF",
            "value": 868759
        },
        {
            "id": "ZMB",
            "value": 435811
        },
        {
            "id": "ZWE",
            "value": 154532
        },
        {
            "id": "KOR",
            "value": 903190
        }
    ]
    return (
        <Layout>
            <Box sx={{ height: '75vh' }}>
                <ResponsiveChoropleth /* or Choropleth for fixed dimensions */
                    data={data}
                    features={geo.features}
                    margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
                    colors="nivo"
                    domain={[0, 1000000]}
                    unknownColor="#666666"
                    label="properties.name"
                    valueFormat=".2s"
                    projectionScale={130}
                    enableGraticule={false}
                    graticuleLineColor="#dddddd"
                    borderWidth={0.5}
                    borderColor="#152538"
                    legends={[
                        {
                            anchor: 'bottom-left',
                            direction: 'column',
                            justify: true,
                            translateX: 20,
                            translateY: -100,
                            itemsSpacing: 0,
                            itemWidth: 94,
                            itemHeight: 18,
                            itemDirection: 'left-to-right',
                            itemTextColor: '#444444',
                            itemOpacity: 0.85,
                            symbolSize: 18
                        }
                    ]}
                />
            </Box>
        </Layout>
    )
}

export default Geography