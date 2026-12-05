export const posters = [
  { id: "agricultural-systems", category: "foundations", width: 1024, height: 1536, thumbWidth: 520, thumbHeight: 780, references: ["drusch"] },
  { id: "phenology", category: "vegetation", width: 1122, height: 1402, thumbWidth: 620, thumbHeight: 775, references: ["bolton", "drusch"] },
  { id: "irrigation", category: "water", width: 1122, height: 1402, thumbWidth: 620, thumbHeight: 775, references: ["ozdogan", "jones", "drusch"] },
  { id: "canopy", category: "vegetation", width: 1122, height: 1402, thumbWidth: 620, thumbHeight: 775, references: ["zheng", "drusch"] },
  { id: "stress", category: "water", width: 1122, height: 1402, thumbWidth: 620, thumbHeight: 775, references: ["jones", "drusch"] },
  { id: "why-terrinuum", category: "foundations", width: 1448, height: 1086, thumbWidth: 620, thumbHeight: 465, references: [] },
];

export const literature = {
  drusch: { author: "Drusch et al. (2012)", title: "Sentinel-2: ESA's Optical High-Resolution Mission for GMES Operational Services", journal: "Remote Sensing of Environment", doi: "10.1016/j.rse.2011.11.026" },
  zheng: { author: "Zheng & Moskal (2009)", title: "Retrieving Leaf Area Index (LAI) Using Remote Sensing: Theories, Methods and Sensors", journal: "Sensors", doi: "10.3390/s90402719" },
  bolton: { author: "Bolton et al. (2020)", title: "Continental-scale land surface phenology from harmonized Landsat 8 and Sentinel-2 imagery", journal: "Remote Sensing of Environment", doi: "10.1016/j.rse.2020.111685" },
  ozdogan: { author: "Ozdogan et al. (2010)", title: "Remote Sensing of Irrigated Agriculture: Opportunities and Challenges", journal: "Remote Sensing", doi: "10.3390/rs2092274" },
  jones: { author: "Jones (2004)", title: "Irrigation scheduling: advantages and pitfalls of plant-based methods", journal: "Journal of Experimental Botany", doi: "10.1093/jxb/erh213" },
  mcbratney: { author: "McBratney et al. (2003)", title: "On digital soil mapping", journal: "Geoderma", doi: "10.1016/S0016-7061(03)00223-4" },
  belgiu: { author: "Belgiu & Csillik (2018)", title: "Sentinel-2 cropland mapping using pixel-based and object-based time-weighted dynamic time warping analysis", journal: "Remote Sensing of Environment", doi: "10.1016/j.rse.2017.10.005" },
  vanboekel: { author: "Van Boekel (2008)", title: "Kinetic modeling of food quality: a critical review", journal: "Comprehensive Reviews in Food Science and Food Safety", doi: "10.1111/j.1541-4337.2007.00036.x" },
  baranyi: { author: "Baranyi & Roberts (1994)", title: "A dynamic approach to predicting bacterial growth in food", journal: "International Journal of Food Microbiology", doi: "10.1016/0168-1605(94)90157-0" },
  bas: { author: "Baş & Boyacı (2007)", title: "Modeling and optimization I: Usability of response surface methodology", journal: "Journal of Food Engineering", doi: "10.1016/j.jfoodeng.2005.11.024" },
};
