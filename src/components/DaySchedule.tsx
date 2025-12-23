import { useState } from 'react';
import { ChevronDown, ChevronUp, Clock, Lightbulb, Zap, Award } from 'lucide-react';

interface ScheduleItem {
  time: string;
  activity: string;
  description: string;
  why?: string;
  how?: string;
  benefits?: string;
}

interface DayScheduleProps {
  day: number;
  schedule: ScheduleItem[];
  id: string;
}

function ScheduleItemCard({ item }: { item: ScheduleItem }) {
  const [itemExpanded, setItemExpanded] = useState(false);
  const hasDetails = item.why || item.how || item.benefits;

  return (
    <div className={`bg-white rounded-xl border border-gray-200 overflow-hidden transition-all duration-300 hover:shadow-md ${hasDetails && itemExpanded ? 'ring-2 ring-blue-100' : ''}`}>
      <button
        onClick={() => hasDetails && setItemExpanded(!itemExpanded)}
        className={`w-full p-6 text-left transition-all duration-300 ${hasDetails ? 'hover:bg-gradient-to-r hover:from-blue-50 hover:to-transparent cursor-pointer' : 'cursor-default'}`}
        disabled={!hasDetails}
      >
        <div className="flex flex-col sm:flex-row sm:items-start sm:space-x-6">
          <div className="flex-shrink-0 mb-3 sm:mb-0">
            <div className="inline-flex items-center px-3 py-1 bg-gray-900 text-white text-xs font-semibold rounded-full shadow-sm">
              {item.time}
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h4 className="text-lg font-bold text-gray-900 mb-1.5 transition-colors duration-300">
                  {item.activity}
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
              {hasDetails && (
                <div className={`flex-shrink-0 transition-all duration-300 ${itemExpanded ? 'text-blue-600' : 'text-gray-400'}`}>
                  {itemExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </div>
              )}
            </div>
          </div>
        </div>
      </button>

      {itemExpanded && hasDetails && (
        <div className="px-6 pb-6 pt-4 border-t border-gray-100 bg-gradient-to-b from-blue-50/30 to-transparent space-y-5 animate-in fade-in slide-in-from-top-2 duration-300">
          {item.why && (
            <div className="flex gap-4">
              <div className="flex-shrink-0 pt-1">
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-100">
                  <Lightbulb size={16} className="text-blue-600" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h5 className="font-semibold text-gray-900 text-xs uppercase tracking-wider mb-2 text-blue-900">
                  Why
                </h5>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {item.why}
                </p>
              </div>
            </div>
          )}
          {item.how && (
            <div className="flex gap-4">
              <div className="flex-shrink-0 pt-1">
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-orange-100">
                  <Zap size={16} className="text-orange-600" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h5 className="font-semibold text-gray-900 text-xs uppercase tracking-wider mb-2 text-orange-900">
                  How
                </h5>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {item.how}
                </p>
              </div>
            </div>
          )}
          {item.benefits && (
            <div className="flex gap-4">
              <div className="flex-shrink-0 pt-1">
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-green-100">
                  <Award size={16} className="text-green-600" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h5 className="font-semibold text-gray-900 text-xs uppercase tracking-wider mb-2 text-green-900">
                  Benefits
                </h5>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {item.benefits}
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function DaySchedule({ day, schedule, id }: DayScheduleProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section id={id} className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            Day {day} Schedule
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-blue-500 to-orange-500 mx-auto rounded-full"></div>
        </div>

        <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl overflow-hidden border border-gray-200 shadow-lg hover:shadow-xl transition-shadow duration-300">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full px-8 py-7 flex items-center justify-between bg-gradient-to-r from-gray-900 to-gray-800 text-white hover:from-gray-800 hover:to-gray-700 transition-all duration-300 group"
          >
            <div className="flex items-center space-x-4">
              <Clock size={24} className="group-hover:scale-110 transition-transform duration-300" />
              <span className="text-xl font-semibold">
                {isExpanded ? 'Hide' : 'View'} Detailed Schedule
              </span>
            </div>
            <div className={`transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}>
              {isExpanded ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
            </div>
          </button>

          {isExpanded && (
            <div className="p-8 animate-in fade-in slide-in-from-top-4 duration-300">
              <div className="space-y-5">
                {schedule.map((item, index) => (
                  <ScheduleItemCard key={index} item={item} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export const day1Schedule: ScheduleItem[] = [
  {
    time: '08:00 - 09:00',
    activity: 'Arrival and Registration',
    description: 'Welcome reception with refreshments. Participants settle into accommodation and receive programme materials.',
    why: 'To ensure a smooth, stress-free transition from travel to the retreat environment. A chaotic arrival sets a negative tone; a calm, organized welcome immediately begins the de-stressing process and makes attendees feel valued and expected.',
    how: 'Coordinated shuttle service from a central pick-up point to the venue. Upon arrival, a streamlined registration desk provides welcome packs (with itinerary, venue map, wellness tips, and branded items). A light, healthy breakfast station allows early arrivals to mingle and nourish themselves.',
    benefits: 'Reduces logistical anxiety, establishes immediate care and organization, facilitates early informal networking, and ensures participants are settled and ready to engage by the official start time.',
  },
  {
    time: '09:00 - 09:30',
    activity: 'Opening Session',
    description: 'Introduction to retreat objectives, schedule overview, and structured activities to establish rapport and psychological safety.',
    why: 'To formally commence the retreat, align everyone with the overarching goals, and set a positive, participative tone. It frames the next two days as a purposeful investment, not just time away from the office.',
    how: 'A brief, inspiring welcome from an Eagle Corporation HR leader, linking the retreat directly to company values and the well-being challenge. This is immediately followed by a light, non-threatening icebreaker activity designed to learn names and shared interests.',
    benefits: 'Creates shared intent and buy-in, reduces initial social awkwardness, builds a foundation of openness, and signals a shift from individual to collective experience.',
  },
  {
    time: '09:30 - 10:45',
    activity: 'Morning Wellness Activity',
    description: 'Guided nature walk or gentle group exercise to promote physical relaxation and mental clarity.',
    why: 'To address the physical manifestation of stress (muscle tension, fatigue) and quiet the "busy mind." This activity uses physical movement to transition participants from a state of "doing" to a state of "being," essential for a wellness retreat.',
    how: 'Led by a certified instructor who offers adaptable options for all fitness levels. Session focuses on gentle stretching, breathwork (pranayama), and mindfulness, held in a serene space (e.g., lawn, hall with views).',
    benefits: 'Releases physical tension, improves circulation, teaches simple stress-relief techniques, enhances mindfulness, and boosts energy levels for the day ahead.',
  },
  {
    time: '11:00 - 12:30',
    activity: 'Leadership Mini Workshop',
    description: 'Interactive session exploring leadership styles, emotional intelligence, and effective team guidance in high-pressure environments.',
    why: 'To address a root cause of workplace stress—leadership dynamics—by equipping leaders (and aspiring leaders) with skills to create psychologically safer, more supportive teams. This demonstrates Eagle Corp\'s commitment to cultural change from the top.',
    how: 'An interactive workshop involving short theory inputs on empathetic communication, followed by scenario-based role-playing or case studies relevant to Eagle Corp\'s context. Focus is on active listening and supportive feedback.',
    benefits: 'Provides tangible management skills, models the empathetic behavior expected post-retreat, increases leaders\' self-awareness, and shows all attendees the company is investing in healthier management practices.',
  },
  {
    time: '12:30 - 13:30',
    activity: 'Lunch',
    description: 'Nutritious meal with dietary accommodations. Informal networking opportunity.',
    why: 'To refuel the body with nutritious food that sustains energy (avoiding the post-lunch slump) and to continue fostering organic, unstructured connection among colleagues.',
    how: 'A buffet with clearly labeled, diverse, and healthy dietary options (vegetarian, vegan, gluten-free, etc.). Seating encourages mixing across different teams.',
    benefits: 'Supports physical well-being through nutrition, reinforces the wellness theme, and provides a vital social period that strengthens relationships in a relaxed setting.',
  },
  {
    time: '13:30 - 15:30',
    activity: 'Team Dynamics Workshop',
    description: 'Facilitated exploration of team roles, communication patterns, and strategies for enhancing collaboration.',
    why: 'This is the core collaborative exercise to directly tackle the goal of enhancing trust and communication. It moves teams from theoretical concepts to practical, shared experiences that reveal and improve their working dynamics.',
    how: 'Facilitated group activities such as personality assessments (e.g., simplified DiSC), "blindfold guide" trust exercises, or collaborative problem-solving challenges. Debriefs focus on communication styles, trust, and leveraging strengths.',
    benefits: 'Builds tangible trust, improves non-verbal and verbal communication, increases awareness of team member strengths, and creates a shared reference point for "how we work best together."',
  },
  {
    time: '15:45 - 17:00',
    activity: 'Problem-Solving Breakouts',
    description: 'Small group activities applying workshop concepts to realistic workplace scenarios.',
    why: 'To apply the refreshed mindsets and improved team dynamics to real, work-adjacent challenges. This creates a direct link between the retreat experience and tangible, post-retreat business value.',
    how: 'Cross-functional teams are given a curated, non-critical business challenge or opportunity. Using facilitated brainstorming techniques (like "How Might We..."), they work together to propose innovative solutions.',
    benefits: 'Generates valuable ideas for the company, allows practice of new collaboration skills in a safe space, builds cross-departmental networks, and provides a sense of accomplishment and purpose.',
  },
  {
    time: '17:00 - 18:30',
    activity: 'Free Time and Wellness Options',
    description: 'Personal time for reflection, optional wellness activities, or informal socializing.',
    why: 'To prevent overload and respect introvert recovery time. Choice is empowering and allows individuals to engage in activities that are most personally restorative, which is a core principle of sustainable well-being.',
    how: 'Providing clear, optional guided activities: a nature walk with a guide, a quiet journaling station with prompts, or simply the space to network informally over tea.',
    benefits: 'Reduces cognitive fatigue, honors individual preferences, allows for personal reflection, and enables deeper one-on-one connections to form organically.',
  },
  {
    time: '18:30 - 20:00',
    activity: 'Dinner and Reflection',
    description: 'Evening meal followed by facilitated group reflection on day one insights and experiences.',
    why: 'To anchor the day\'s learnings through guided reflection, which deepens integration, and to end the formal day with a sense of community and shared insight.',
    how: 'A family-style or buffet dinner. At each table, reflection cards with open-ended questions (e.g., "What was your most meaningful moment today?" or "What\'s one thing you learned about a colleague?") prompt structured sharing.',
    benefits: 'Solidifies key takeaways, encourages vulnerability and sharing in a safe setting, builds deeper empathy as colleagues hear each other\'s perspectives, and ends the day on a purposeful, connected note.',
  },
  {
    time: '20:00 onwards',
    activity: 'Relaxation and Social Time',
    description: 'Optional informal gathering to strengthen relationships in a relaxed setting.',
    why: 'To provide pure, unstructured downtime for fun and relationship-building without an agenda. This social bonding is crucial for team cohesion and psychological safety.',
    how: 'Opening up spaces like a lounge with board games, a fire pit, or providing light refreshments. Music, casual conversation, and games happen organically.',
    benefits: 'Strengthens social bonds, allows people to connect as individuals (not just colleagues), reduces any residual formal tension, and ensures the retreat experience is enjoyable and rejuvenating on a personal level.',
  },
];

export const day2Schedule: ScheduleItem[] = [
  {
    time: '07:30 - 08:15',
    activity: 'Mindfulness Session',
    description: 'Guided meditation and breathing exercises to cultivate presence and focus for the day ahead.',
    why: 'To intentionally set a calm, focused, and present tone for the final day. This practice grounds participants, reduces morning anxiety, and primes the mind for learning and collaboration, reinforcing that well-being is a daily practice, not a one-time event.',
    how: 'A guided session led by a mindfulness coach or facilitator. Involves seated breathwork (like diaphragmatic breathing) and a short, focused meditation, with an emphasis on observing thoughts without judgment.',
    benefits: 'Lowers cortisol levels, improves mental clarity and emotional regulation, teaches a portable stress-management tool for the workplace, and creates collective focus among the group.',
  },
  {
    time: '08:15 - 09:00',
    activity: 'Breakfast',
    description: 'Healthy morning meal with time for informal conversation and mental preparation.',
    why: 'To provide energy for a full morning of active workshops. This communal meal continues the informal bonding from Day 1 and allows participants to discuss insights from the mindfulness session in a relaxed setting.',
    how: 'A substantial buffet offering proteins, complex carbs, and fresh fruit, with ample coffee/tea stations. Layout encourages mingling.',
    benefits: 'Supports sustained cognitive and physical energy, promotes casual social integration, and models the importance of starting the day with proper nourishment.',
  },
  {
    time: '09:00 - 10:30',
    activity: 'Communication and Feedback Workshop',
    description: 'Skills development in active listening, constructive feedback, and difficult conversations.',
    why: 'To directly address a core driver of workplace stress—poor communication and ineffective feedback—by providing a structured, safe framework. This equips teams with a common language and methodology to improve daily interactions.',
    how: 'A blended session: a concise presentation on models like Nonviolent Communication or the Situation-Behavior-Impact (SBI) feedback model, followed by structured role-play exercises where participants practice giving and receiving constructive feedback on low-stakes scenarios.',
    benefits: 'Reduces misunderstandings and conflict, builds psychological safety, increases confidence in having difficult conversations, and provides a tangible skill set to improve team health immediately upon return.',
  },
  {
    time: '10:30 - 10:45',
    activity: 'Snack Break',
    description: 'Light refreshments and energizing break.',
    why: 'A strategic pause to maintain energy and cognitive function. It prevents mental fatigue, allows participants to briefly process the workshop content, and offers a moment of respite before the physically engaging outdoor session.',
    how: 'A quick, "grab-and-go" station with healthy snacks like nuts, fruit, yogurt, or energy bars, along with water and infused drinks.',
    benefits: 'Maintains blood sugar levels for optimal brain function, provides a mental reset, and sustains focus and engagement for the remaining activities.',
  },
  {
    time: '10:45 - 12:00',
    activity: 'Outdoor Team Challenges',
    description: 'Structured activities requiring collaboration, strategic thinking, and effective communication.',
    why: 'To translate the morning\'s communication and trust theories into embodied experience. Physical collaboration in a novel environment breaks down mental barriers, forces practical problem-solving, and builds camaraderie through shared, fun accomplishment.',
    how: 'Facilitated challenges such as a low-ropes course element, a "blindfold maze" navigation, or a creative construction task using limited natural materials. Activities are designed to require clear communication, trust, and collaborative creativity to succeed.',
    benefits: 'Reinforces learning through experiential practice, builds profound trust and interdependence, enhances creative problem-solving, and creates lasting, positive shared memories that strengthen team identity.',
  },
  {
    time: '12:00 - 13:00',
    activity: 'Lunch',
    description: 'Midday meal and rest period.',
    why: 'To refuel after physical activity and provide a relaxed space for teams to debrief their outdoor experiences organically. This meal serves as a social anchor point to discuss the morning\'s successes and lessons.',
    how: 'A satisfying buffet with dietary options clearly labeled. Seating remains open to encourage mixed groups.',
    benefits: 'Physical recovery, consolidation of learning through informal discussion, and sustained community building.',
  },
  {
    time: '13:00 - 14:00',
    activity: 'Action Planning Session',
    description: 'Individual and team development of concrete strategies for sustaining retreat outcomes in the workplace.',
    why: 'To bridge the retreat experience with tangible post-retreat action. This critical session moves from reflection to commitment, ensuring insights translate into real-world initiatives, providing a clear return on investment (ROI) for Eagle Corporation.',
    how: 'In small groups (by team or department), facilitated brainstorming to create 1-2 specific, actionable wellness or collaboration initiatives they can implement back at the office (e.g., a "walking meeting" policy, a weekly check-in ritual, a peer-recognition program).',
    benefits: 'Creates accountability and ownership, generates concrete value for the company, prevents the "retreat high" from fading, and empowers employees to be agents of cultural change.',
  },
  {
    time: '14:00 - 14:30',
    activity: 'Feedback Collection',
    description: 'Structured evaluation process capturing participant insights, satisfaction, and suggestions.',
    why: 'To gather essential quantitative and qualitative data on the retreat\'s immediate impact. This demonstrates a commitment to continuous improvement, provides evidence for ROI, and gives participants a final voice, making them feel heard.',
    how: 'Anonymous digital or paper feedback forms focusing on content, facilitation, logistics, and perceived value. This can be followed by a brief, facilitated full-group debrief asking for standout moments and suggestions.',
    benefits: 'Provides critical data to measure success against the original goals, identifies strengths and areas for future improvement, and offers closure by allowing participants to share final reflections.',
  },
  {
    time: '14:30 - 15:00',
    activity: 'Closing Session and Certificate',
    description: 'Programme synthesis, acknowledgment of progress, commitment to ongoing development, and certificate presentation.',
    why: 'To provide formal, positive closure to the transformational experience. This ritual acknowledges participation, reinforces key messages, and ends on a high note of appreciation and shared purpose, solidifying the retreat\'s significance.',
    how: 'A short, inspirational closing speech from a senior Eagle Corp leader or facilitator, summarizing the journey and reiterating commitment to well-being. Presentation of participation certificates and a group photo.',
    benefits: 'Fosters a sense of shared accomplishment, provides a tangible memento (certificate), strengthens connection to the company, and sets a motivated, unified tone for returning to work.',
  },
  {
    time: '15:00 onwards',
    activity: 'Departure',
    description: 'Transportation arrangements and participant departure.',
    why: 'To manage the transition back to "normal life" in an organized, supportive manner. A chaotic departure can undo the retreat\'s calm; a smooth one extends the sense of care and respect.',
    how: 'Organized, scheduled shuttle buses depart for the corporate HQ or central drop-off point. Organizers are present to thank participants individually and assist as needed.',
    benefits: 'Reduces post-event logistical stress, maintains the positive environment until the very end, and ensures a safe, coordinated return for all attendees.',
  },
];
