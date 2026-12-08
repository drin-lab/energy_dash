import { ResponsiveBarplot} from "./BarChart";
import { ResponsiveLineChart} from "./LineChart";
import { ResponsiveStackedAreaChart} from "./StackedAreaChart";
import { ResponsiveDonutChart} from "./DonutChart";
import { data} from "./data";
import { GlobeIcon} from "./GlobeIcon";
import { SunIcon} from "./SunIcon";
import { BoltIcon} from "./BoltIcon";
import { PieIcon} from "./PieIcon";
import "./App.css";
import "./GapminderTheme.css";
import { Legend } from "./Legend";
import { BulbIcon } from "./BulbIcon";

export default function App() {
  return (
    <div className="gm-root dashboard">
      <h1 className="dash-title">
        <BulbIcon/>
        Energy Consumption Mix</h1>
      <Legend/>
      <div className="dash-grid">
      <div className="gm-card">
        <header className="gm-header">
          <p className="gm-eyebrow">
            <GlobeIcon />
            Energy World
          </p>
          <h2 className="gm-title">Top Ten Countries</h2>
          <p className="gm-subtitle">
            All energy values are in TWh (terawatt-hours).
          </p>
        </header>
        <div className="gm-plot">
          <ResponsiveBarplot data={data} />
        </div>
      </div>

      {/* Card 2: LineChart, abaixo do card 1*/}
      <div className="gm-card card-line">
        <header className="gm-header">
          <p className="gm-eyebrow">
            <SunIcon />
            Renewable trend
          </p>
          <h2 className="gm-title">The rise of green energy</h2>
          <p className="gm-subtitle">
            World renewable sources by type, 1965–2024 (TWh) 
          </p>
        </header>
        <div className="gm-plot">
          <ResponsiveLineChart country="World"/>
        </div>
      </div>
    
     {/*Card 3: StackedAreaChart*/}
         <div className="gm-card card-stacked">
        <header className="gm-header">
          <p className="gm-eyebrow">
            <BoltIcon />
            Energy Mix 
          </p>
          <h2 className="gm-title">Global energy mix</h2>
          <p className="gm-subtitle">
            The global energy mix from 1965 to 2024 (TWh) 
          </p>
        </header>
        <div className="gm-plot">
          <ResponsiveStackedAreaChart country="World"/>
        </div>
      </div>
    
      {/*Card 4:Donutchart*/}
      <div className="gm-card card-donut">
        <header className="gm-header">
          <p className="gm-eyebrow">
            <PieIcon />
            Energy Snapshot 
          </p>
          <h2 className="gm-title">The state of energy consumption</h2>
          <p className="gm-subtitle">
          Share of each source, 2024 (TWh).
          </p>
        </header>
        <div className="gm-plot">
          <ResponsiveDonutChart country="World"/>
        </div>
      </div>
      </div>
    </div>
  );
}
