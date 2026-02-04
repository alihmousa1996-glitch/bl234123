# 🚗 Car Shipping Manager - Container & RoRo

**Professional web application for managing car shipping logistics with Container and RoRo methods.**

## ✨ Features

### 📊 Dashboard
- **Real-time Statistics**: Total bookings, vehicles, RoRo/Container counts
- **Recent Activity**: Latest bookings at a glance
- **Quick Stats**: Average costs, popular destinations, trending methods

### ➕ Create Bookings
- **Complete Booking Forms**: All necessary information in one place
- **Flexible Vehicle Entry**: Add unlimited vehicles per booking
- **Dual Shipping Methods**: Support for both Container (20ft/40ft/45ft) and RoRo
- **Automatic Cost Calculation**: Real-time total cost updates
- **Container Options**: FCL (Full Container Load) or LCL (Less than Container Load)

### 📦 Booking Management
- **View All Bookings**: Organized list with key information
- **Search & Filter**: Find bookings by number, customer, or destination
- **Method Filter**: Filter by Container or RoRo
- **Edit/Delete**: Full CRUD operations
- **Detailed View**: See complete booking information in modal

### 💰 Cost Calculator
- **Compare Methods**: Side-by-side RoRo vs Container cost comparison
- **Multiple Routes**: US East/West Coast, Canada to various global destinations
- **Smart Recommendations**: Automatic suggestion based on cost and requirements
- **Detailed Breakdowns**: Base rates, port fees, documentation costs
- **Capacity Planning**: Automatic container size selection based on vehicle count

### 🚙 Vehicle Database
- **Quick Reference**: Common vehicle specifications
- **10 Popular Models**: Toyota, Honda, Ford, BMW, Mercedes, Tesla, etc.
- **Dimensions & Weight**: Length, width, height, weight for each model

### 📄 PDF Generation
- **Professional Documents**: Generate booking PDFs
- **Complete Information**: All booking details, vehicles, and costs
- **Branded Output**: Custom headers and formatting
- **Easy Download**: One-click PDF creation

### 💾 Data Management
- **LocalStorage**: All data saved in browser (no server needed)
- **Export/Import**: JSON export for backup and sharing
- **Persistent**: Data survives browser close
- **No Database Required**: 100% client-side storage

## 🚀 Quick Start

### Option 1: Open Directly (Easiest)
1. Download all 3 files to a folder
2. Double-click `index.html`
3. Start using immediately!

### Option 2: Local Server
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx http-server

# Then open: http://localhost:8000
```

### Option 3: GitHub Pages (Free Hosting)
1. Create GitHub repository
2. Upload all files
3. Enable GitHub Pages in Settings
4. Access at: `https://yourusername.github.io/car-shipping-manager`

### Option 4: Netlify (Free Hosting)
1. Go to [Netlify.com](https://netlify.com)
2. Drag & drop the folder
3. Get instant live URL!

## 📁 File Structure

```
car-shipping-manager/
├── index.html      # Main HTML structure
├── styles.css      # Complete styling
├── app.js          # All JavaScript logic
└── README.md       # This file
```

## 🎯 How to Use

### Creating a Booking

1. **Click "New Booking" tab**
2. **Fill in booking details**:
   - Booking number
   - Date
   - Shipping method (Container or RoRo)
3. **Enter customer information**:
   - Name, email, phone, address
4. **Select shipping route**:
   - Origin and destination ports
   - Estimated departure date
5. **Add vehicles**:
   - Click "Add Vehicle" for each car
   - Enter VIN, year, make, model, color, condition
6. **Enter costs**:
   - Shipping cost
   - Port fees
   - Insurance
   - Other fees
   - Total calculates automatically
7. **Click "Save Booking"** or **"Save & Generate PDF"**

### Using the Calculator

1. **Go to "Cost Calculator" tab**
2. **Enter details**:
   - Number of vehicles
   - Origin port region
   - Destination region
3. **View comparison**:
   - RoRo costs and advantages
   - Container costs and advantages
   - Automatic recommendation

### Managing Bookings

**View All**: Click "All Bookings" tab
**Search**: Use search bar to find specific bookings
**Filter**: Select Container or RoRo to filter
**View Details**: Click "View Details" button
**Edit**: Click "Edit" to modify booking
**Generate PDF**: Click "PDF" to download document
**Delete**: Click "Delete" to remove booking

## 💡 Tips & Best Practices

### When to Use RoRo
- ✅ Functional vehicles only
- ✅ Budget-conscious shipping
- ✅ Standard cars/trucks
- ✅ Fast turnaround needed
- ❌ No personal items allowed
- ❌ Max 1/4 tank of fuel

### When to Use Container
- ✅ Non-functional vehicles
- ✅ Luxury or classic cars
- ✅ Need to ship personal items
- ✅ Maximum protection needed
- ✅ Multiple vehicles (FCL)
- ✅ Sharing space with others (LCL)

### Container Capacity
- **20ft**: 1-2 standard cars
- **40ft**: 3-4 standard cars
- **45ft**: 4-5 standard cars

### Port Selection Guide
**US East Coast Ports**:
- Newark, NJ
- Savannah, GA
- Miami, FL

**US West Coast Ports**:
- Los Angeles, CA
- Houston, TX

**Canadian Ports**:
- Montreal, QC
- Vancouver, BC

**Popular Destinations**:
- West Africa: Tema (Ghana), Lagos (Nigeria)
- Europe: Southampton (UK), Hamburg (Germany), Antwerp (Belgium)
- Middle East: Dubai, Jebel Ali (UAE)
- South Africa: Durban

## 🔧 Technical Details

### Technologies Used
- **HTML5**: Modern semantic structure
- **CSS3**: Responsive design with Flexbox/Grid
- **Vanilla JavaScript**: No frameworks needed
- **localStorage API**: Client-side data storage
- **jsPDF**: PDF generation library
- **jsPDF-AutoTable**: Table formatting in PDFs

### Browser Compatibility
- ✅ Chrome/Edge (Recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Opera
- ⚠️ IE 11 (Limited support)

### Storage Capacity
- **localStorage**: ~5-10 MB
- **Estimated**: 500-1000 bookings
- **Per Browser**: Each browser has separate data
- **Per Computer**: Each device stores independently

## 🔐 Data Privacy

- ✅ **100% Local**: All data stays in your browser
- ✅ **No Server**: No data sent to external servers
- ✅ **No Tracking**: No analytics or tracking
- ✅ **Your Control**: Export/delete anytime

## 📱 Mobile Responsive

The application is fully responsive and works on:
- 📱 Smartphones
- 📱 Tablets
- 💻 Laptops
- 🖥️ Desktops

## 🆓 Cost

**100% FREE!**
- No subscriptions
- No hidden fees
- No server costs
- No maintenance fees

## 🚀 Future Enhancements (Optional)

If you want to add more features:
- 📧 Email notifications
- 🌐 Multi-user with Firebase
- 📊 Advanced analytics
- 🗺️ Shipment tracking
- 💳 Payment integration
- 🔔 Reminders & alerts

## 🤝 Support

If you need help or want to add features:
1. Check this README
2. Review the comments in the code
3. Ask for assistance

## 📄 License

Free to use for personal or commercial purposes!

---

## 🎉 Start Shipping Cars Today!

Open `index.html` and create your first booking!

**Made with ❤️ for efficient car shipping logistics**
