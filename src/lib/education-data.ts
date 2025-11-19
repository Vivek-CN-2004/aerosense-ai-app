export type EducationTopic = {
  id: number;
  title: string;
  explanation: string;
  whyItMatters: string;
  tips?: string[];
};

export const educationData: EducationTopic[] = [
  {
    id: 1,
    title: 'What is AQI?',
    explanation: 'AQI (Air Quality Index) is a number used to communicate how polluted the air currently is. It runs on a scale from 0 to 500, where lower values indicate cleaner air and higher values indicate more severe air pollution.',
    whyItMatters: 'AQI helps you understand the potential health risks associated with the air quality in your area, allowing you to make informed decisions about your outdoor activities.',
    tips: ['Check the AQI daily before planning outdoor activities.', 'Avoid strenuous outdoor exercise when the AQI is above 150.'],
  },
  {
    id: 2,
    title: 'What Are PM2.5 and PM10?',
    explanation: 'PM2.5 and PM10 are types of particulate matter (tiny particles) suspended in the air. PM2.5 particles are very fine (less than 2.5 micrometers in diameter) and can travel deep into the respiratory tract, reaching the lungs and entering the bloodstream.',
    whyItMatters: 'PM2.5 is particularly dangerous because its small size allows it to cause respiratory issues, heart problems, and other long-term health effects. Common sources include vehicle exhaust, industrial emissions, and smoke.',
    tips: ['Use an air purifier with a HEPA filter to capture PM2.5 particles indoors.', 'Wear a well-fitting N95 mask outdoors during high pollution days.'],
  },
  {
    id: 3,
    title: 'How AQI is Calculated',
    explanation: 'AQI is calculated based on the concentration of five major air pollutants: ground-level ozone (O3), particulate matter (PM2.5 and PM10), carbon monoxide (CO), sulfur dioxide (SO2), and nitrogen dioxide (NO2). The highest concentration of any single pollutant determines the final AQI value for that time.',
    whyItMatters: 'Understanding how AQI is calculated helps you know which pollutants are most prevalent in your area and what their specific health impacts might be.',
  },
  {
    id: 4,
    title: 'What is SMOG?',
    explanation: 'Smog is a type of air pollution that reduces visibility, formed by a mixture of smoke and fog. It is often caused by the reaction of sunlight with nitrogen oxides and volatile organic compounds in the atmosphere.',
    whyItMatters: 'Smog can cause or aggravate health problems such as asthma, emphysema, chronic bronchitis, and other respiratory issues, as well as eye irritation.',
    tips: ['Limit outdoor activities on smoggy days, especially during the afternoon when sunlight is strongest.', 'Use public transport to reduce vehicle emissions, which contribute to smog.'],
  },
  {
    id: 5,
    title: 'Indoor vs Outdoor Air Pollution',
    explanation: 'Outdoor air pollution comes from sources like factories and vehicles. Indoor air pollution, however, can be just as harmful and is caused by sources like cooking fumes, cleaning products, mold, and dust.',
    whyItMatters: 'People spend most of their time indoors, so the quality of indoor air is crucial for health. Poor indoor air can lead to "Sick Building Syndrome," with symptoms like headaches, dizziness, and respiratory irritation.',
    tips: ['Ensure good ventilation in your home by opening windows.', 'Use exhaust fans in kitchens and bathrooms to remove pollutants.'],
  },
  {
    id: 6,
    title: 'How Pollutants Affect Health',
    explanation: 'Exposure to air pollutants can cause a range of health effects, from short-term issues like coughing, wheezing, and eye irritation to long-term problems. These can include chronic respiratory diseases, lung cancer, and heart disease.',
    whyItMatters: 'Sensitive groups, such as children, the elderly, and people with pre-existing heart or lung conditions, are particularly vulnerable to the harmful effects of air pollution.',
    tips: ['Pay attention to your body and reduce exposure if you experience symptoms.', 'Consult a doctor if you have persistent respiratory issues.'],
  },
  {
    id: 7,
    title: 'Easy Home Remedies to Reduce Indoor Pollution',
    explanation: 'You can significantly improve indoor air quality with a few simple changes. These remedies are natural and cost-effective ways to create a healthier living environment.',
    whyItMatters: 'Reducing indoor pollutants can alleviate allergies, asthma symptoms, and reduce the risk of long-term health problems caused by poor air quality.',
    tips: [
      'Keep indoor plants like Areca Palm, Snake Plant, and Money Plant, which are known to purify the air.',
      'Avoid burning incense sticks or synthetic air fresheners, which release harmful chemicals. Opt for essential oil diffusers instead.',
      'Improve ventilation by opening windows for 10-15 minutes each day.'
    ],
  },
  {
    id: 8,
    title: 'Safe Breathing Practices',
    explanation: 'Adopting safe breathing practices can minimize your intake of harmful pollutants, especially when you are outdoors in a polluted environment.',
    whyItMatters: 'These practices help protect your lungs and reduce the immediate health impacts of exposure to poor air quality, such as coughing and shortness of breath.',
    tips: [
      'Wear a well-fitting N95 or N99 mask when AQI levels are high.',
      'Avoid outdoor exercise during peak traffic hours or in areas with heavy vehicle congestion.',
      'Stay hydrated by drinking plenty of water throughout the day.'
    ],
  },
  {
    id: 9,
    title: 'Reduce Air Pollution at Home',
    explanation: 'Everyday activities can contribute to air pollution. By making conscious choices, you can reduce your household’s contribution to overall pollution.',
    whyItMatters: 'Collective small actions can lead to a significant improvement in local air quality and reduce the overall pollution load in the environment.',
    tips: [
      'Avoid burning plastic, leaves, or other waste materials, as this releases toxic fumes.',
      'Use LPG or electric stoves for cooking instead of burning wood or coal.',
      'Regularly clean and maintain air conditioner filters, fans, and chimneys to ensure they operate efficiently.'
    ],
  },
];
