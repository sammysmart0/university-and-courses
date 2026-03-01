import { useState } from "react";
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import CourseCard from '../components/CourseCard';

const mockFaculties = [
    {
        "id": 1,
        "name": "Science",
        "courses": [
            { "id": 1, "name": "Computer Science" },
            { "id": 2, "name": "Biology" },
            { "id": 3, "name": "Chemistry" },
            { "id": 4, "name": "Physics" },
            { "id": 5, "name": "Mathematics" },
            { "id": 6, "name": "Statistics" },
            { "id": 7, "name": "Biochemistry" },
            { "id": 8, "name": "Microbiology" },
            { "id": 9, "name": "Geology" },
            { "id": 10, "name": "Industrial Chemistry" },
            { "id": 11, "name": "Biotechnology" },
            { "id": 12, "name": "Environmental Science" },
            { "id": 13, "name": "Science and Laboratory Technology (SLT)" },
            { "id": 14, "name": "Zoology" },
            { "id": 15, "name": "Plant Science" },
            { "id": 16, "name": "Geophysics" },
            { "id": 17, "name": "Library & Information Technology" }
        ]
    },
    {
        "id": 2,
        "name": "Engineering",
        "courses": [
            { "id": 18, "name": "Computer Engineering" },
            { "id": 19, "name": "Electrical and Electronics Engineering" },
            { "id": 20, "name": "Mechanical Engineering" },
            { "id": 21, "name": "Civil Engineering" },
            { "id": 22, "name": "Chemical Engineering" },
            { "id": 23, "name": "Agricultural Engineering" },
            { "id": 24, "name": "Petroleum Engineering" },
            { "id": 25, "name": "Systems Engineering" },
            { "id": 26, "name": "Aerospace Engineering" },
            { "id": 27, "name": "Biomedical Engineering" },
            { "id": 28, "name": "Industrial Engineering" },
            { "id": 29, "name": "Software Engineering" },
            { "id": 30, "name": "Mechatronics Engineering" },
            { "id": 31, "name": "Environmental Engineering" }
        ]
    },
    {
        "id": 3,
        "name": "Arts and Humanities",
        "courses": [
            { "id": 32, "name": "English Language & Literature" },
            { "id": 33, "name": "History" },
            { "id": 34, "name": "Philosophy" },
            { "id": 35, "name": "Fine Arts" },
            { "id": 36, "name": "Music" },
            { "id": 37, "name": "Theatre Arts" },
            { "id": 38, "name": "Religious Studies" },
            { "id": 39, "name": "Languages" },
            { "id": 40, "name": "Linguistics" },
            { "id": 41, "name": "Creative Arts" },
            { "id": 42, "name": "Cultural Studies" },
            { "id": 43, "name": "Journalism & Mass Communications" }
        ]
    },
    {
        "id": 4,
        "name": "Social Sciences",
        "courses": [
            { "id": 44, "name": "Psychology" },
            { "id": 45, "name": "Sociology" },
            { "id": 46, "name": "Economics" },
            { "id": 47, "name": "Political Science" },
            { "id": 48, "name": "Geography" },
            { "id": 49, "name": "International Relations" },
            { "id": 50, "name": "Anthropology" },
            { "id": 51, "name": "Demography" },
            { "id": 52, "name": "Development Studies" },
            { "id": 53, "name": "Peace and Conflict Studies" },
            { "id": 54, "name": "Social Work" },
            { "id": 55, "name": "Communication Studies" },
            { "id": 56, "name": "Criminology" }
        ]
    },
    {
        "id": 5,
        "name": "Law",
        "courses": [
            { "id": 57, "name": "Common Law" },
            { "id": 58, "name": "International Law" },
            { "id": 59, "name": "Commercial Law" },
            { "id": 60, "name": "Criminal Law" },
            { "id": 61, "name": "Civil Law" },
            { "id": 62, "name": "Constitutional Law" },
            { "id": 63, "name": "Bachelor of Laws (LLB)" },
            { "id": 64, "name": "Master of Laws (LLM)" },
            { "id": 65, "name": "Corporate Law" },
            { "id": 66, "name": "Human Rights Law" },
            { "id": 67, "name": "Environmental Law" },
            { "id": 68, "name": "Intellectual Property Law" }
        ]
    },
    {
        "id": 6,
        "name": "Medicine and Health Sciences",
        "courses": [
            { "id": 69, "name": "Medicine and Surgery" },
            { "id": 70, "name": "Nursing" },
            { "id": 71, "name": "Pharmacy" },
            { "id": 72, "name": "Physiotherapy" },
            { "id": 73, "name": "Medical Laboratory Science" },
            { "id": 74, "name": "Radiography" },
            { "id": 75, "name": "Dentistry" },
            { "id": 76, "name": "Optometry" },
            { "id": 77, "name": "Public Health" },
            { "id": 78, "name": "Nutrition and Dietetics" },
            { "id": 79, "name": "Biomedical Science" },
            { "id": 80, "name": "Anatomy" },
            { "id": 81, "name": "Veterinary Medicine" },
            { "id": 82, "name": "Pharmaceutical Sciences" }
        ]
    },
    {
        "id": 7,
        "name": "Education",
        "courses": [
            { "id": 83, "name": "Computer Education" },
            { "id": 84, "name": "Education Administration and Management" },
            { "id": 85, "name": "Science Education" },
            { "id": 86, "name": "Special Education" },
            { "id": 87, "name": "Physical Education" },
            { "id": 88, "name": "Educational Technology" },
            { "id": 89, "name": "Guidance and Counseling" },
            { "id": 90, "name": "Early Childhood Education" },
            { "id": 91, "name": "Adult and Continuing Education" },
            { "id": 92, "name": "Curriculum and Instruction" },
            { "id": 93, "name": "Educational Psychology" },
            { "id": 94, "name": "Educational Leadership" }
        ]
    }
];

const Faculties = () => {
    const [faculties] = useState(mockFaculties);
    const [selectedFaculty, setSelectedFaculty] = useState(faculties[0] || null);

    return (
        <>
            <Navbar />
            <Sidebar faculties={faculties} selectedFaculty={selectedFaculty} onSelectFaculty={setSelectedFaculty} />

            <main className="ml-64 p-6">
                <CourseCard selectedFaculty={selectedFaculty} />
            </main>
        </>
    );
};

export default Faculties;