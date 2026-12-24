// Source: CGWB 2025 Dynamic Ground Water Resources, state annexure II.
// All resource/extraction figures are reported hectare-metres per year.
const ap='https://cgwb.gov.in/cgwbpnm/public/publication-detail/2096';
const ts='https://cgwb.gov.in/cgwbpnm/public/publication-detail/2123';
const dl='https://cgwb.gov.in/cgwbpnm/public/publication-detail/2103';
export const groundwater={
 hyderabad:{area:'Hyderabad district',year:2025,resource:6165.55,extraction:6061.83,stage:98.32,source:ts},
 delhi:{area:'Delhi NCT (overall)',year:2025,resource:34557.15,extraction:31828.23,stage:92.10,source:dl},
 rajahmundry:{area:'East Godavari district',year:2025,resource:107239,extraction:36250.71,stage:33.80,source:ap},
 visakhapatnam:{area:'Visakhapatnam district',year:2025,resource:12418.6,extraction:5445.76,stage:43.85,source:ap},
 vijayawada:{area:'NTR district',year:2025,resource:69639.44,extraction:24763.28,stage:35.56,source:ap},
 tirupati:{area:'Tirupati district',year:2025,resource:152903.9,extraction:55683.98,stage:36.42,source:ap}
};
