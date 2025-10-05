import { Router, Route } from './router';
import HomePage from './HomePage';
import TermsOfService from './TermsOfService';
import RefundPolicy from './RefundPolicy';
import PrivacyPolicy from './PrivacyPolicy';

function App() {
  return (
    <Router>
      <Route path="/" component={HomePage} />
      <Route path="/terms" component={TermsOfService} />
      <Route path="/refund" component={RefundPolicy} />
      <Route path="/privacy" component={PrivacyPolicy} />
    </Router>
  );
}

export default App;
