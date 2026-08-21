import express from 'express'; import { SupplierEvidenceIssuanceGovernance } from './domain.mjs';
const app = express(); app.use(express.json()); const platform = new SupplierEvidenceIssuanceGovernance();
app.get('/health', (_request, response) => response.status(200).json({ status: 'ok', service: 'supplier-evidence-issuance-governance-platform' }));
app.post('/issuances', (request, response) => { try { response.status(201).json(platform.request(request.body)); } catch (error) { response.status(400).json({ error: error.message }); } });
app.post('/issuances/:issuanceId/authorization', (request, response) => { try { response.status(200).json(platform.authorize({ issuanceId: request.params.issuanceId, ...request.body })); } catch (error) { response.status(400).json({ error: error.message }); } });
app.post('/issuances/:issuanceId/delivery', (request, response) => { try { response.status(200).json(platform.confirmDelivery({ issuanceId: request.params.issuanceId, ...request.body })); } catch (error) { response.status(400).json({ error: error.message }); } });
const port = Number(process.env.PORT || 35000); app.listen(port, '0.0.0.0', () => console.log(`supplier-evidence-issuance-governance-platform listening on ${port}`));
