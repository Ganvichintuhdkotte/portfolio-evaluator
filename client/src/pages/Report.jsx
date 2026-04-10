import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchProfile } from "../utils/api";
import RadarChart from "../components/RadarChart";

const Report = () => {
  const { username } = useParams();
  const [report, setReport] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const cleanUsername = username.replace("/", "").trim().toLowerCase();

        const res = await fetchProfile(cleanUsername);
        setReport(res.data);
      } catch (err) {
        console.error(err);
        setError("User not found ❌");
      }
    };

    loadData();
  }, [username]);

  if (error) return <h2>{error}</h2>;
  if (!report) return <h2>Loading...</h2>;

  return (
    <div style={{ textAlign: "center" }}>
      <h1>{report.username}</h1>

      <img
        src={report.avatarUrl}
        width="120"
        style={{ borderRadius: "50%" }}
      />

      <h2>Score: {report.scores.overall}</h2>

      <RadarChart scores={report.scores} />
    </div>
  );
};

export default Report;