export interface BookPage {
  id: number;
  title: string;
  content: string;
  imageUrl?: string;
  bgColor?: string;
}

export const bookPages: BookPage[] = [
  {
    id: 1,
    title: 'HOW FASTING IMPACTS FERTILITY',
    content: `Fasting involves abstaining from food and drink for a specified period, which may vary in duration and intensity.

WHY PEOPLE FAST
• Health
• Spiritual
• Weight loss

TYPES OF FASTING
• Time-restricted eating (e.g., 12-16 h window)
• Intermittent fasting (e.g., 5:2 or more)
• Religious / festival fasts (with partial or full food abstinence)`,
    imageUrl: 'https://images.unsplash.com/photo-1751984034233-eb9d2c0937c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVnbmFudCUyMHdvbWFuJTIwaGVhbHRoeSUyMGZvb2QlMjBudXRyaXRpb258ZW58MXx8fHwxNzcwNjM0MDcwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    bgColor: 'bg-gradient-to-br from-amber-50 to-orange-100',
  },
  {
    id: 2,
    title: 'WHAT IS FASTING?',
    content: `Fasting involves abstaining from food and drink for a specified period, which may vary in duration and intensity.

WHY PEOPLE FAST
Health, Spiritual, Weight loss

TYPES OF FASTING
• Time-restricted eating (e.g., 12-16 h window)
• Intermittent fasting (e.g., 5:2 or more)
• Religious / festival fasts (with partial or full food abstinence)

IMPORTANT CAVEAT
Fasting is not a one-size-fits-all approach, especially when fertility or pregnancy is involved.`,
    bgColor: 'bg-gradient-to-br from-slate-100 to-slate-200',
  },
  {
    id: 3,
    title: 'IN FEMALES - BIOLOGICAL CHANGE',
    content: `Lower insulin, reduced body fat, increased stress hormones

Reduced calorie and nutrient intake

Disruption in menstrual hormone balance (LH, FSH, estrogen)

POSSIBLE EFFECT
Irregular menstrual cycles due to altered ovarian function

Deficiencies in iron, folate, and B12 can affect ovulation

May lead to anovulation or a shortened luteal phase`,
    imageUrl: 'https://images.unsplash.com/photo-1608023642775-9b3b86de7128?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGhvbGRpbmclMjBiYWJ5JTIwaW5mYW50fGVufDF8fHx8MTc3MDYzNDA3MHww&ixlib=rb-4.1.0&q=80&w=1080',
    bgColor: 'bg-gradient-to-br from-green-50 to-emerald-100',
  },
  {
    id: 4,
    title: 'IN MALES - BIOLOGICAL CHANGE',
    content: `Hormonal changes

Inadequate energy and nutrients

Oxidative stress from fasting

POSSIBLE EFFECT
Lower testosterone and higher cortisol levels

May reduce sperm production and sperm quality

Can increase sperm cell damage

Sustained testing can disrupt women's hormonal balance required for regular ovulation and affect men's health by reducing essential energy and nutrients.`,
    imageUrl: 'https://images.unsplash.com/photo-1666979290238-2d862b573345?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwZXhlcmNpc2UlMjB3ZWxsbmVzc3xlbnwxfHx8fDE3NzA2MzM1MzF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    bgColor: 'bg-gradient-to-br from-blue-50 to-cyan-100',
  },
  {
    id: 5,
    title: 'NUTRITION & LIFESTYLE TIPS',
    content: `• Maintain a balanced diet rich in proteins, healthy fats, and complex carbohydrates
• Stay adequately hydrated throughout the day
• Consider moderate, regular physical activity
• Ensure sufficient sleep and stress management
• Consult healthcare providers before starting any fasting regimen
• Monitor menstrual cycles and hormonal health regularly
• Take appropriate supplements as recommended by your doctor`,
    imageUrl: 'https://images.unsplash.com/photo-1636249253913-40e83d5423e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwaGVhbHRoJTIwaW5mb2dyYXBoaWMlMjBkZXNpZ258ZW58MXx8fHwxNzcwNjM0MDcxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    bgColor: 'bg-gradient-to-br from-purple-50 to-pink-100',
  },
  {
    id: 6,
    title: 'RESEARCH INSIGHTS',
    content: `Recent studies have shown mixed results regarding the impact of intermittent fasting on fertility. While some research suggests potential benefits for metabolic health, other studies indicate possible disruptions to reproductive hormones.

KEY FINDINGS:
• Short-term fasting may improve insulin sensitivity
• Prolonged fasting can affect hormone production
• Individual responses vary significantly
• More research is needed on long-term effects
• Timing and duration of fasts matter greatly`,
    imageUrl: 'https://images.unsplash.com/photo-1766375460550-60dcfddd352d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjBmYW1pbHklMjBwbGFubmluZ3xlbnwxfHx8fDE3NzA2MzQwNzF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    bgColor: 'bg-gradient-to-br from-rose-50 to-red-100',
  },
  {
    id: 7,
    title: 'WHEN TO SEEK HELP',
    content: `If you're experiencing any of the following, consult a healthcare provider:

• Irregular or absent menstrual cycles for more than 3 months
• Difficulty conceiving after 6-12 months of trying
• Significant unexplained weight loss or gain
• Extreme fatigue or mood changes
• Signs of hormonal imbalance
• Concerns about nutritional deficiencies

Professional guidance can help you develop a safe, personalized approach to fasting and fertility.`,
    imageUrl: 'https://images.unsplash.com/photo-1692182549439-2a78c119dc40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwbGlmZXN0eWxlJTIweW9nYXxlbnwxfHx8fDE3NzA2MzQwNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    bgColor: 'bg-gradient-to-br from-teal-50 to-green-100',
  },
  {
    id: 8,
    title: 'CONCLUSION',
    content: `Fasting can have complex effects on fertility, with both potential benefits and risks depending on individual circumstances.

KEY TAKEAWAYS:
• Fasting is not one-size-fits-all
• Individual health status matters greatly
• Proper nutrition is crucial for reproductive health
• Consult professionals before major dietary changes
• Listen to your body and monitor your health
• Balance is key for optimal fertility outcomes

Remember: Your health and well-being should always be the top priority when considering any dietary intervention.`,
    bgColor: 'bg-gradient-to-br from-indigo-50 to-purple-100',
  },
];
