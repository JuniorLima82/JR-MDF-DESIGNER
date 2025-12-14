/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,

  images: {
    remotePatterns: [
      // Domínios já existentes:
      {
        protocol: "https",
        hostname: "www.colchaocostarica.com.br",
      },
      {
        protocol: "https",
        hostname: "moveiscasabonita.com.br",
      },

      // Domínios adicionais usados no seu projeto:
      {
        protocol: "https",
        hostname: "product-hub-prd.madeiramadeira.com.br",
      },
      {
        protocol: "https",
        hostname: "cdn.awsli.com.br",
      },
      {
        protocol: "https",
        hostname: "loja.shoppingescritorio.com.br",
      },
      {
        protocol: "https",
        hostname: "encrypted-tbn0.gstatic.com",
      },

      // ----------------------------------------------
      // 👉 ADICIONE MAIS DOMÍNIOS AQUI (exemplo):
      // {
      //   protocol: "https",
      //   hostname: "meu-novo-dominio.com",
      // },
      // ----------------------------------------------
    ],
  },
};

export default nextConfig;
