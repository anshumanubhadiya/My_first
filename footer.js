class CustomFooter extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
            <style>
                footer {
                    background: linear-gradient(135deg, #2d3748 0%, #1a202c 100%);
                }
                .footer-link {
                    transition: all 0.3s ease;
                }
                .footer-link:hover {
                    color: #FF5A5F;
                    transform: translateX(5px);
                }
                .social-icon {
                    transition: all 0.3s ease;
                }
                .social-icon:hover {
                    transform: translateY(-5px);
                    color: #FF5A5F;
                }
            </style>
            <footer class="text-white pt-12 pb-6">
                <div class="container mx-auto px-4">
                    <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                        <div>
                            <h3 class="text-2xl font-bold mb-4">HeartSync<span class="text-primary">Pulse</span></h3>
                            <p class="text-gray-400">Finding your perfect match with advanced compatibility algorithms and fun interactive features.</p>
                        </div>
                        <div>
                            <h4 class="text-lg font-semibold mb-4">Company</h4>
                            <ul class="space-y-2">
                                <li><a href="#" class="footer-link text-gray-400">About Us</a></li>
                                <li><a href="#" class="footer-link text-gray-400">Careers</a></li>
                                <li><a href="#" class="footer-link text-gray-400">Press</a></li>
                                <li><a href="#" class="footer-link text-gray-400">Blog</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 class="text-lg font-semibold mb-4">Support</h4>
                            <ul class="space-y-2">
                                <li><a href="#" class="footer-link text-gray-400">Help Center</a></li>
                                <li><a href="#" class="footer-link text-gray-400">Safety Tips</a></li>
                                <li><a href="#" class="footer-link text-gray-400">Community Guidelines</a></li>
                                <li><a href="#" class="footer-link text-gray-400">Contact Us</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 class="text-lg font-semibold mb-4">Legal</h4>
                            <ul class="space-y-2">
                                <li><a href="#" class="footer-link text-gray-400">Terms of Service</a></li>
                                <li><a href="#" class="footer-link text-gray-400">Privacy Policy</a></li>
                                <li><a href="#" class="footer-link text-gray-400">Cookie Policy</a></li>
                            </ul>
                        </div>
                    </div>
                    <div class="border-t border-gray-700 pt-6 flex flex-col md:flex-row justify-between items-center">
                        <p class="text-gray-400 mb-4 md:mb-0">© 2023 HeartSync Pulse. All rights reserved.</p>
                        <div class="flex space-x-6">
                            <a href="#" class="social-icon text-gray-400 hover:text-primary"><i data-feather="facebook"></i></a>
                            <a href="#" class="social-icon text-gray-400 hover:text-primary"><i data-feather="twitter"></i></a>
                            <a href="#" class="social-icon text-gray-400 hover:text-primary"><i data-feather="instagram"></i></a>
                            <a href="#" class="social-icon text-gray-400 hover:text-primary"><i data-feather="linkedin"></i></a>
                        </div>
                    </div>
                </div>
            </footer>
        `;
  }
}

customElements.define('custom-footer', Custom