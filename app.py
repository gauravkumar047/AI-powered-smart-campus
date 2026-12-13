from flask import Flask, render_template

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/notices")
def notices():

    notice_list = [
        {
            "title": "Semester Examination Schedule",
            "category": "Examination",
            "date": "13 December 2026",
            "description": "The semester examination schedule has been released.",
            "priority": "High"
        },
        {
            "title": "Project Phase-I Evaluation",
            "category": "Academic",
            "date": "12 December 2026",
            "description": "Students must bring their project report and presentation.",
            "priority": "High"
        },
        {
            "title": "Technical Workshop",
            "category": "Events",
            "date": "10 December 2026",
            "description": "A workshop on artificial intelligence and web development.",
            "priority": "Normal"
        }
    ]

    return render_template("notices.html", notices=notice_list)

if __name__ == "__main__":
    app.run(debug=True)