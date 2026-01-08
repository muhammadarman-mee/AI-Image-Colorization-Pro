### **Project 4: Black and White Image Colorization**

* **Repository Name:** `AI-Image-Colorization-Pro`
* **Short Description:** A deep learning application that automatically transforms grayscale (black and white) images into vibrant, realistic color images. Built using **Python, Flask, and OpenCV**, this project utilizes a pre-trained **Caffe model** and **Deep Neural Networks (DNN)** to predict and apply natural colors to historical or monochromatic photos.

---

### **README.md Content**

# **Black and White Image Colorization with Deep Learning**

**Image Colorizer** is an AI-powered tool that breathes life into old black and white photographs. By using Deep Neural Networks, the system analyzes the grayscale patterns and predicts the most likely colors for every pixel, creating a high-quality colorized version of the original image.

---

## **🚀 Key Features**

* **Automated Colorization:** Converts any grayscale image to color using a pre-trained Caffe model.
* **User Interface:** A simple, responsive web dashboard where users can upload photos and view the "Before & After" results side-by-side.
* **OpenCV Integration:** Leverages the `cv2.dnn` module for high-speed inference and image processing.
* **Lab Color Space:** Uses the Lab color space technique to separate Lightness (L) from Color (a, b) for more accurate results.
* **Fast Processing:** Optimized to provide colorized results in seconds.

---

## **🛠️ Technology Stack**

* **Backend:** Python with **Flask**.
* **Computer Vision:** **OpenCV** (Open Source Computer Vision Library).
* **Deep Learning:** Caffe Framework (utilizing `.caffemodel` and `.prototxt`).
* **Numerical Processing:** **NumPy**.
* **Frontend:** HTML5, CSS3, and JavaScript.

---

## **📂 System Workflow**

The system follows a 4-step process to colorize images:

1. **Preprocessing:** The uploaded image is resized and converted into the **Lab color space**.
2. **Feature Extraction:** The L-channel (Lightness) is extracted and passed to the Deep Learning model.
3. **Color Prediction:** The model predicts the **'a'** (green-red) and **'b'** (blue-yellow) color channels.
4. **Reconstruction:** The predicted channels are merged back with the original L-channel to produce the final RGB color image.

---

## **🔧 Installation & Setup**

1. **Clone the Repository:**
```bash
git clone https://github.com/your-username/AI-Image-Colorization-Pro.git
cd AI-Image-Colorization-Pro

```


2. **Install Dependencies:**
```bash
pip install -r requirements.txt

```


3. **Download Model Files:**
Place the following files in the `models/` directory:
* `colorization_release_v2.caffemodel`
* `models_colorization_deploy_v2.prototxt`
* `pts_in_hull.npy`


4. **Run the App:**
```bash
python app.py

```



---

## **🎓 Author**

**Muhammad Arman** **Software Engineer** *Bachelor of Science in Software Engineering* *University of Sahiwal*

4. **Image Colorizer** (Computer Vision AI)

This is a very strong and diverse portfolio for a Software Engineer. Ready to upload?
