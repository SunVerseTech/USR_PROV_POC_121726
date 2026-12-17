if (typeof (SiebelAppFacade.NYJCUserProvisionLandingAppletPR) === 'undefined') {

    SiebelJS.Namespace('SiebelAppFacade.NYJCUserProvisionLandingAppletPR');

    define('siebel/custom/NYJCUserProvisionLandingAppletPR', [], function() {

        SiebelAppFacade.NYJCUserProvisionLandingAppletPR = (function() {

            function NYJCUserProvisionLandingAppletPR(pm) {
                SiebelAppFacade.NYJCUserProvisionLandingAppletPR.superclass.constructor.call(this, pm);
            };
			
            SiebelJS.Extend(NYJCUserProvisionLandingAppletPR, SiebelAppFacade.PhysicalRenderer);

            var opm;
            var fullId;
            var placeholder;
						   

            NYJCUserProvisionLandingAppletPR.prototype.Init = function() {
                SiebelAppFacade.NYJCUserProvisionLandingAppletPR.superclass.Init.call(this);
                opm = this.GetPM();
                fullId = this.GetPM().Get("GetFullId");
                placeholder = $("#s_" + fullId + "_div");
            };
			
			NYJCUserProvisionLandingAppletPR.prototype.ShowUI = function() {
				SiebelAppFacade.NYJCUserProvisionLandingAppletPR.superclass.ShowUI.call( this );
				
				require(['3rdParty/bootstrap-5.3.2.min'], function(dependency) {
					$.ajax({
						url:'htmltemplates/NYJC-USR-PROV-Landing-Page.html',
						success: function (data){
							$("#" + fullId).html(data);
							// bind all Page2 handlers after HTML is injected
							var $ctx = $("#" + fullId);

							$ctx.find("#sel-landing-next").on("click", NextPage);
						}
					});
				});
            };
			
			
            NYJCUserProvisionLandingAppletPR.prototype.BindEvents = function() {
                SiebelAppFacade.NYJCUserProvisionLandingAppletPR.superclass.BindEvents.call(this);
            };

            NYJCSELAARMLandingAppletPR.prototype.BindData = function() {
                SiebelAppFacade.NYJCUserProvisionLandingAppletPR.superclass.BindData.call(this);
            };

            NYJCSELAARMLandingAppletPR.prototype.EndLife = function(bRefresh) {
                SiebelAppFacade.NYJCUserProvisionLandingAppletPR.superclass.EndLife.call(this, bRefresh);
            };

            return NYJCUserProvisionLandingAppletPR;
        }());
        return 'SiebelAppFacade.NYJCUserProvisionLandingAppletPR';
    });
}
