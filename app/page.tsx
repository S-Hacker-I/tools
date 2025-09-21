import Invoice from './Invoice/Page';
function Page() {
  return (
    <section className='p-10'>
      {/* <Revcal /> */}
      <Invoice />
      <div>
        <script
          async
          data-cfasync="false"
          src="//pl23764518.revenuecpmgate.com/a8c35b36588fae1cc67a757e1916fb22/invoke.js"
        ></script>
        <div id="container-a8c35b36588fae1cc67a757e1916fb22"></div>
      </div>
    </section>
  );
}

export default Page;
