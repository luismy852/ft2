"use client";
import { useEffect, useState } from "react";
import styles from "../components/vista.module.css";

interface Course {
  id: number;
  name: string;
}

export default function Login() {
  const [course, setCourse] = useState<Course | null>(null);

  useEffect(() => {
    const programId = localStorage.getItem("program_id");

    if (programId) {
      fetch(`http://3.129.92.76:4000/course/${programId}`)
        .then(res => res.json())
        .then(data => {
          if (Array.isArray(data) && data.length > 0) {
            setCourse(data[0]);
          }
        })
        .catch(err => console.error("Error:", err));
    }
  }, []);

  return (
    <div className={styles.contenedor}>
      <h1>Felicidades</h1>
      <p>Has sido asignado:</p>
      <h2>{course ? course.name : "Cargando curso..."}</h2>
      <p>Muy pronto tendrás información de este curso</p>
    </div>
  );
}
