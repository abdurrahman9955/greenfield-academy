import { Select } from '../locationsAndSubjects/Select';
import { KPISection } from './KPISection';
import { MarksCharts } from './MarksCharts';
import { useMarksData } from './useMarksData';

export const MarksView = () => {

  const {
    level,
    setLevel,
    year,
    setYear,
    term,
    setTerm,
    kpis,
    examData,
    testData
  } = useMarksData();

  return (
    <div className="space-y-6">

      {/* FILTERS */}
      <div className="grid md:grid-cols-3 gap-4">
        <Select value={level} onChange={(e:any)=>setLevel(e.target.value)} options={[
          {label:'Nursery',value:'Nursery'},
          {label:'Primary',value:'Primary'},
          {label:'Secondary',value:'Secondary'}
        ]}/>

        <Select value={year} onChange={(e:any)=>setYear(e.target.value)} options={[
          {label:'2026',value:'2026'},
          {label:'2025',value:'2025'}
        ]}/>

        <Select value={term} onChange={(e:any)=>setTerm(e.target.value)} options={[
          {label:'First Term',value:'1'},
          {label:'Second Term',value:'2'},
          {label:'Third Term',value:'3'}
        ]}/>
      </div>
      {/* @ts-ignore */}
      <KPISection kpis={kpis} />

      <MarksCharts examData={examData} testData={testData} />

    </div>
  );
};
