export const portfolioData = [
  {
    id: "everest-tkd",
    projectName: "Everest Taekwondo",
    metric: "Global Registration Synced in <1.2s",
    frontEndImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop", // Placeholder for your high-res mockup
    backEndCode: `// Multi-Role Permission Architecture
const verifyGlobalAdmin = async (req, res, next) => {
  try {
    const user = await RoleModel.findById(req.user.id)
      .populate('permissions')
      .lean();
      
    if (!user.permissions.includes('GLOBAL_WRITE')) {
      return res.status(403).json({ 
        error: 'Insufficient clearance for node sync.' 
      });
    }
    
    // Initialize Redis PubSub for global state sync
    await redisClient.publish('tkd_sync_channel', JSON.stringify({
      action: 'UPDATE_RANK',
      payload: req.body
    }));
    
    next();
  } catch (err) {
    logger.error('Sync failure: ', err);
  }
};`
  },
  {
    id: "arunodaya",
    projectName: "Arunodaya Distillery",
    metric: "Reduced Manual Workload by 40%",
    frontEndImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop", // Placeholder for your high-res mockup
    backEndCode: `// Supply Chain Inventory Schema (Prisma)
model InventoryBatch {
  id              String   @id @default(uuid())
  batchCode       String   @unique
  distillationVol Float    // Measured in Liters
  alcoholContent  Float    // ABV Percentage
  status          Status   @default(FERMENTING)
  
  warehouseId     String
  warehouse       Warehouse @relation(fields: [warehouseId], references: [id])
  
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  
  @@index([status, warehouseId])
}`
  }
];