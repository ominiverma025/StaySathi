# ⚡ Simple Setup Guide - Just Copy & Paste These Commands

## 📝 Step-by-Step Installation (macOS)

Follow these commands in order. Copy and paste each one into your terminal.

---

## ✅ STEP 1: Install Homebrew (Package Manager)

Open Terminal and run:

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

Press ENTER when prompted. This may take 5-10 minutes.

---

## ✅ STEP 2: Install Java 17

```bash
brew install openjdk@17
```

```bash
echo 'export PATH="/opt/homebrew/opt/openjdk@17/bin:$PATH"' >> ~/.zshrc
```

```bash
source ~/.zshrc
```

**Verify:**
```bash
java -version
```

Should show: `openjdk version "17.0.x"`

---

## ✅ STEP 3: Install Maven

```bash
brew install maven
```

**Verify:**
```bash
mvn -version
```

Should show: `Apache Maven 3.x.x`

---

## ✅ STEP 4: Install MySQL

```bash
brew install mysql
```

```bash
brew services start mysql
```

**Set password:**
```bash
mysql_secure_installation
```

When prompted:
- Press ENTER for no existing password
- Type `y` to set new password
- Enter password: `root`
- Confirm password: `root`
- Type `y` for all remaining questions

**Verify:**
```bash
mysql -u root -p
```

Enter password: `root`

If you see `mysql>`, it works! Type `exit` to quit.

---

## ✅ STEP 5: Create Database

```bash
cd "/Users/shivaniagarwal/Documents/Project Management/StaySathi"
```

```bash
mysql -u root -p < database-schema.sql
```

Enter password: `root`

You should see: "Database setup completed!"

---

## ✅ STEP 6: Configure Backend

```bash
open -a TextEdit backend/src/main/resources/application.properties
```

Find this line:
```
spring.datasource.password=root
```

Make sure it says `root` (or whatever password you set in Step 4).

Save and close the file.

---

## ✅ STEP 7: Build and Run Backend

**Open Terminal 1:**

```bash
cd "/Users/shivaniagarwal/Documents/Project Management/StaySathi/backend"
```

```bash
mvn clean install
```

This will download dependencies (takes 5-10 minutes first time).

Then start the server:
```bash
mvn spring-boot:run
```

Wait until you see:
```
Hostel Management System is running on http://localhost:8080/api
```

**✨ Keep this terminal open! Don't close it!**

---

## ✅ STEP 8: Run Frontend

**Open Terminal 2** (new terminal window):

```bash
cd "/Users/shivaniagarwal/Documents/Project Management/StaySathi/frontend/pages"
```

```bash
python3 -m http.server 3000
```

You should see:
```
Serving HTTP on :: port 3000
```

**✨ Keep this terminal open too!**

---

## ✅ STEP 9: Open in Browser

Open your web browser and go to:

```
http://localhost:3000/login.html
```

You should see the StaySathi login page! 🎉

---

## 🎯 Quick Test

### Create Warden Account:
1. Click "Sign Up"
2. Fill in:
   - Name: `Admin User`
   - Username: `admin`
   - Password: `admin123`
   - Confirm Password: `admin123`
   - Role: `Warden`
3. Click "Sign Up"

### Login:
- Username: `admin`
- Password: `admin123`

You should see the Warden Dashboard!

---

## 🔄 Daily Usage

After the first time, you only need to:

### To run on Terminal:
```bash
 cd "/Users/shivaniagarwal/Documents/Project Management/StaySathi/backend"
mvn clean package -DskipTests
mvn spring-boot:run       
```


### Browser:
```
http://localhost:3000/login.html
```

---

## ⚠️ Common Issues

### Issue: "Command not found: brew"
**Solution:** Homebrew didn't install. Try Step 1 again.

### Issue: "Command not found: java"
**Solution:** 
```bash
brew install openjdk@17
echo 'export PATH="/opt/homebrew/opt/openjdk@17/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc
```

### Issue: "Access denied for user 'root'"
**Solution:** Password is wrong. Check Step 6 - make sure password in `application.properties` matches what you set in Step 4.

### Issue: "Port 8080 already in use"
**Solution:** 
```bash
lsof -i :8080
kill -9 <PID_FROM_ABOVE_COMMAND>
```

### Issue: Backend won't start
**Check MySQL is running:**
```bash
brew services list | grep mysql
```

Should show: `mysql started`

If not:
```bash
brew services start mysql
```

---

## 📞 Still Having Issues?

1. Open `INSTALLATION_GUIDE.md` for detailed troubleshooting
2. Check Terminal outputs for error messages (text in RED)
3. Make sure both terminals (backend and frontend) are still running

---

## ✅ Success Checklist

Everything is working if:
- [ ] Terminal 1 shows "Hostel Management System is running"
- [ ] Terminal 2 shows "Serving HTTP on"
- [ ] Browser opens login page
- [ ] You can sign up and login
- [ ] You see the dashboard after login

---

**That's it! You're done! 🚀**

Now explore the application and try all features!

