
import React, { useEffect, useState } from "react";
import api from "../api";

const AIInsights = () => {
  const [insights, setInsights] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const res = await api.get("/ai/insights");
      setInsights(res.data.insights);
      setLoading(false);
    };
    load();
  }, []);

  return (
    <div className="page">
      <h1>AI Insights</h1>
      <p className="page-subtitle">
        Personalized suggestions based on your budgets and spending this month.
      </p>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="insights-list">
          {insights.map((item, index) => (
            <div key={index} className={`insight-card insight-${item.type}`}>
              {item.message}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AIInsights;
