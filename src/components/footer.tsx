'use client'

import { PlusGrid, PlusGridItem, PlusGridRow } from '@/components/plus-grid'
import { Button } from './button'
import { Container } from './container'
import { Gradient } from './gradient'
import { Link } from './link'
import { Icon } from './logo'
import { Subheading } from './text'
import { useState, useEffect } from 'react'
import * as Headless from '@headlessui/react'

function ZohoFormModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  useEffect(() => {
    if (isOpen && typeof window !== 'undefined') {
      // Load jQuery if not already loaded
      if (!(window as any).jQuery) {
        const script = document.createElement('script')
        script.src = 'https://ajax.googleapis.com/ajax/libs/jquery/3.6.4/jquery.min.js'
        script.async = true
        document.body.appendChild(script)
      }
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <Headless.Dialog open={isOpen} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/30" aria-hidden="true" onClick={onClose} />
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Headless.DialogPanel className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-lg shadow-xl">
          <div className="sticky top-0 flex justify-end p-4 bg-white border-b">
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Close modal"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="p-6">
            <div
              id="crmWebToEntityForm"
              className="zcwf_lblLeft crmWebToEntityForm"
              style={{ backgroundColor: 'white', color: 'black', maxWidth: '600px' }}
            >
              <style jsx>{`
                .wf_customMessageBox {
                  font-family: Arial, Helvetica, sans-serif;
                  color: #132c14;
                  background: #f5faf5;
                  box-shadow: 0 2px 6px 0 rgba(0, 0, 0, 0.25);
                  max-width: 90%;
                  width: max-content;
                  word-break: break-word;
                  z-index: 11000;
                  border-radius: 6px;
                  border: 1px solid #a9d3ab;
                  min-width: 100px;
                  padding: 10px 15px;
                  display: flex;
                  align-items: center;
                  position: fixed;
                  top: 20px;
                  left: 50%;
                  transform: translate(-50%, 0);
                }
                .wf_customCircle {
                  position: relative;
                  background-color: #12aa67;
                  border-radius: 100%;
                  width: 20px;
                  height: 20px;
                  flex: none;
                  margin-right: 7px;
                }
                .wf_customCheckMark {
                  box-sizing: unset !important;
                  position: absolute;
                  transform: rotate(45deg) translate(-50%, -50%);
                  left: 6px;
                  top: 9px;
                  height: 8px;
                  width: 3px;
                  border-bottom: 2px solid #fff;
                  border-right: 2px solid #fff;
                }
                .wf_customClose {
                  box-sizing: border-box;
                  position: relative;
                  width: 18px;
                  height: 18px;
                }
                .wf_customClose::after,
                .wf_customClose::before {
                  content: '';
                  display: block;
                  box-sizing: border-box;
                  position: absolute;
                  width: 12px;
                  height: 1.5px;
                  background: #616e88;
                  transform: rotate(45deg);
                  border-radius: 5px;
                  top: 8px;
                  left: 3px;
                }
                .wf_customClose::after {
                  transform: rotate(-45deg);
                }
                #crmWebToEntityForm.zcwf_lblLeft {
                  width: 100%;
                  padding: 25px;
                  margin: 0 auto;
                  box-sizing: border-box;
                }
                #crmWebToEntityForm.zcwf_lblLeft * {
                  box-sizing: border-box;
                }
                #crmWebToEntityForm {
                  text-align: left;
                }
                #crmWebToEntityForm * {
                  direction: ltr;
                }
                .zcwf_lblLeft .zcwf_title {
                  word-wrap: break-word;
                  padding: 0px 6px 10px;
                  font-weight: bold;
                }
                .zcwf_lblLeft.cpT_primaryBtn:hover {
                  background: linear-gradient(#02acff 0, #006be4 100%) no-repeat padding-box !important;
                  box-shadow: 0 -2px 0 0 #0159b9 inset !important;
                  border: 0 !important;
                  color: #fff !important;
                  outline: 0 !important;
                }
                .zcwf_lblLeft .zcwf_col_fld input[type='text'],
                input[type='password'],
                .zcwf_lblLeft .zcwf_col_fld textarea {
                  width: 60%;
                  border: 1px solid #c0c6cc !important;
                  resize: vertical;
                  border-radius: 2px;
                  float: left;
                }
                .zcwf_lblLeft .zcwf_col_lab {
                  width: 30%;
                  word-break: break-word;
                  padding: 0px 6px 0px;
                  margin-right: 10px;
                  margin-top: 5px;
                  float: left;
                  min-height: 1px;
                }
                .zcwf_lblLeft .zcwf_col_fld {
                  float: left;
                  width: 68%;
                  padding: 0px 6px 0px;
                  position: relative;
                  margin-top: 5px;
                }
                .zcwf_lblLeft .zcwf_privacy {
                  padding: 6px;
                }
                .zcwf_lblLeft .wfrm_fld_dpNn {
                  display: none;
                }
                .dIB {
                  display: inline-block;
                }
                .zcwf_lblLeft .zcwf_col_fld_slt {
                  width: 60%;
                  border: 1px solid #ccc;
                  background: #fff;
                  border-radius: 4px;
                  font-size: 12px;
                  float: left;
                  resize: vertical;
                  padding: 2px 5px;
                }
                .zcwf_lblLeft .zcwf_row:after,
                .zcwf_lblLeft .zcwf_col_fld:after {
                  content: '';
                  display: table;
                  clear: both;
                }
                .zcwf_lblLeft .zcwf_col_help {
                  float: left;
                  margin-left: 7px;
                  font-size: 12px;
                  max-width: 35%;
                  word-break: break-word;
                }
                .zcwf_lblLeft .zcwf_help_icon {
                  cursor: pointer;
                  width: 16px;
                  height: 16px;
                  display: inline-block;
                  background: #fff;
                  border: 1px solid #c0c6cc;
                  color: #c1c1c1;
                  text-align: center;
                  font-size: 11px;
                  line-height: 16px;
                  font-weight: bold;
                  border-radius: 50%;
                }
                .zcwf_lblLeft .zcwf_row {
                  margin: 15px 0px;
                }
                .zcwf_lblLeft .formsubmit {
                  margin-right: 5px;
                  cursor: pointer;
                  color: #313949;
                  font-size: 12px;
                }
                .zcwf_lblLeft .zcwf_privacy_txt {
                  width: 90%;
                  color: rgb(0, 0, 0);
                  font-size: 12px;
                  font-family: Arial;
                  display: inline-block;
                  vertical-align: top;
                  color: #313949;
                  padding-top: 2px;
                  margin-left: 6px;
                }
                .zcwf_lblLeft .zcwf_button {
                  font-size: 12px;
                  color: #313949;
                  border: 1px solid #c0c6cc;
                  padding: 3px 9px;
                  border-radius: 4px;
                  cursor: pointer;
                  max-width: 120px;
                  overflow: hidden;
                  text-overflow: ellipsis;
                  white-space: nowrap;
                }
                .zcwf_lblLeft .zcwf_tooltip_over {
                  position: relative;
                }
                .zcwf_lblLeft .zcwf_tooltip_ctn {
                  position: absolute;
                  background: #dedede;
                  padding: 3px 6px;
                  top: 3px;
                  border-radius: 4px;
                  word-break: break-word;
                  min-width: 100px;
                  max-width: 150px;
                  color: #313949;
                  z-index: 100;
                }
                .zcwf_lblLeft .zcwf_ckbox {
                  float: left;
                }
                .zcwf_lblLeft .zcwf_file {
                  width: 55%;
                  box-sizing: border-box;
                  float: left;
                }
                .cBoth:after {
                  content: '';
                  display: block;
                  clear: both;
                }
                .formsubmit.zcwf_button {
                  color: white !important;
                  background: transparent linear-gradient(0deg, #0279ff 0%, #00a3f3 100%);
                }
                @media all and (max-width: 600px) {
                  .zcwf_lblLeft .zcwf_col_lab,
                  .zcwf_lblLeft .zcwf_col_fld {
                    width: auto;
                    float: none !important;
                  }
                  .zcwf_lblLeft .zcwf_col_help {
                    width: 40%;
                  }
                }
              `}</style>
              <div className="wf_customMessageBox" id="wf_splash" style={{ display: 'none' }}>
                <div className="wf_customCircle">
                  <div className="wf_customCheckMark" />
                </div>
                <span id="wf_splash_info" />
              </div>
              <form
                id="webform6563585000001094070"
                name="WebToLeads6563585000001094070"
                acceptCharset="UTF-8"
              >
                <input
                  type="text"
                  style={{ display: 'none' }}
                  name="xnQsjsdp"
                  value="ab223a393bb8601dab761967e3258096e3ea6ab5573a192697c67d9b8f502967"
                />
                <input type="hidden" name="zc_gad" id="zc_gad" value="" />
                <input
                  type="text"
                  style={{ display: 'none' }}
                  name="xmIwtLD"
                  value="f4263b9776c7be884798f8b1796154b56f50db94c471ba3928b527700e69dc1114cc97c32961376fc9bbe729f0fe7ef1"
                />
                <input type="text" style={{ display: 'none' }} name="actionType" value="TGVhZHM=" />
                <input type="text" style={{ display: 'none' }} name="returnURL" value="null" />
                <div className="zcwf_title" style={{ maxWidth: '600px', color: 'black', fontFamily: 'Arial' }}>
                  amara_introcall
                </div>
                <div className="zcwf_row">
                  <div className="zcwf_col_lab" style={{ fontSize: '12px', fontFamily: 'Arial' }}>
                    <label htmlFor="First_Name">First Name</label>
                  </div>
                  <div className="zcwf_col_fld">
                    <input
                      type="text"
                      id="First_Name"
                      aria-required="false"
                      aria-label="First Name"
                      name="First Name"
                      aria-valuemax={40}
                      maxLength={40}
                    />
                    <div className="zcwf_col_help" />
                  </div>
                </div>
                <div className="zcwf_row">
                  <div className="zcwf_col_lab" style={{ fontSize: '12px', fontFamily: 'Arial' }}>
                    <label htmlFor="Last_Name">
                      Last Name
                      <span style={{ color: 'red' }}>*</span>
                    </label>
                  </div>
                  <div className="zcwf_col_fld">
                    <input
                      type="text"
                      id="Last_Name"
                      aria-required="true"
                      aria-label="Last Name"
                      name="Last Name"
                      aria-valuemax={80}
                      maxLength={80}
                    />
                    <div className="zcwf_col_help" />
                  </div>
                </div>
                <div className="zcwf_row">
                  <div className="zcwf_col_lab" style={{ fontSize: '12px', fontFamily: 'Arial' }}>
                    <label htmlFor="Email">
                      Email
                      <span style={{ color: 'red' }}>*</span>
                    </label>
                  </div>
                  <div className="zcwf_col_fld">
                    <input
                      type="email"
                      data-ftype="email"
                      autoComplete="false"
                      id="Email"
                      aria-required="true"
                      aria-label="Email"
                      name="Email"
                      aria-valuemax={100}
                      data-crmlabel=""
                      maxLength={100}
                    />
                    <div className="zcwf_col_help" />
                  </div>
                </div>
                <div className="zcwf_row">
                  <div className="zcwf_col_lab" style={{ fontSize: '12px', fontFamily: 'Arial' }}>
                    <label htmlFor="Mobile">Mobile</label>
                  </div>
                  <div className="zcwf_col_fld">
                    <input
                      type="text"
                      id="Mobile"
                      aria-required="false"
                      aria-label="Mobile"
                      name="Mobile"
                      aria-valuemax={30}
                      maxLength={30}
                    />
                    <div className="zcwf_col_help" />
                  </div>
                </div>
                <div className="zcwf_row">
                  <div className="zcwf_col_lab" style={{ fontSize: '12px', fontFamily: 'Arial' }}>
                    <label htmlFor="Company">Company</label>
                  </div>
                  <div className="zcwf_col_fld">
                    <input
                      type="text"
                      id="Company"
                      aria-required="false"
                      aria-label="Company"
                      name="Company"
                      aria-valuemax={200}
                      maxLength={200}
                    />
                    <div className="zcwf_col_help" />
                  </div>
                </div>
                <div className="zcwf_row">
                  <div className="zcwf_col_lab" style={{ fontSize: '12px', fontFamily: 'Arial' }}>
                    <label htmlFor="Description">Description</label>
                  </div>
                  <div className="zcwf_col_fld">
                    <textarea
                      style={{ fontFamily: 'Arial, sans-serif' }}
                      aria-multiline="true"
                      id="Description"
                      aria-required="false"
                      aria-label="Description"
                      name="Description"
                    />
                    <div className="zcwf_col_help" />
                  </div>
                </div>
                <div className="zcwf_row">
                  <div className="zcwf_privacy">
                    <div className="dIB vaT" style={{ textAlign: 'left' }}>
                      <div className="displayPurpose crm-small-font-size">
                        <label className="newCustomchkbox-md dIB w100_per">
                          <input
                            autoComplete="off"
                            id="privacyTool6563585000001094070"
                            type="checkbox"
                            aria-checked="false"
                            name=""
                            aria-errormessage="privacyErr6563585000001094070"
                            aria-label="privacyTool"
                            onClick={() => {
                              const privacyTool = document.getElementById('privacyTool6563585000001094070') as HTMLInputElement
                              const privacyErr = document.getElementById('privacyErr6563585000001094070')
                              if (privacyTool && privacyTool.checked && privacyErr) {
                                privacyErr.style.visibility = 'hidden'
                                privacyTool.setAttribute('aria-invalid', 'false')
                              }
                            }}
                          />
                        </label>
                      </div>
                    </div>
                    <div className="dIB zcwf_privacy_txt" style={{ fontSize: '12px', fontFamily: 'Arial', color: 'black' }}>
                      I agree to the Privacy Policy and Terms of Service.
                    </div>
                    <div
                      id="privacyErr6563585000001094070"
                      aria-live="polite"
                      style={{ fontSize: '12px', color: 'red', paddingLeft: '5px', visibility: 'hidden' }}
                    >
                      Please accept this
                    </div>
                  </div>
                </div>
                <input type="hidden" style={{ display: 'none' }} name="aG9uZXlwb3Q" value="" />
                <div className="zcwf_row">
                  <div className="zcwf_col_lab" />
                  <div className="zcwf_col_fld">
                    <input
                      type="submit"
                      id="formsubmit"
                      role="button"
                      className="formsubmit zcwf_button"
                      value="Submit"
                      aria-label="Submit"
                      title="Submit"
                    />
                    <input
                      type="reset"
                      className="zcwf_button"
                      role="button"
                      name="reset"
                      value="Reset"
                      aria-label="Reset"
                      title="Reset"
                    />
                  </div>
                </div>
                <script
                  dangerouslySetInnerHTML={{
                    __html: `
                      function privacyAlert6563585000001094070() {
                        var privacyTool = document.getElementById('privacyTool6563585000001094070');
                        var privacyErr = document.getElementById('privacyErr6563585000001094070');
                        if (privacyTool != undefined && !privacyTool.checked) {
                          privacyErr.style.visibility = 'visible';
                          privacyTool.ariaInvalid = 'true';
                          privacyTool.focus();
                          return false;
                        }
                        return true;
                      }
                      function disableErr6563585000001094070() {
                        var privacyTool = document.getElementById('privacyTool6563585000001094070');
                        var privacyErr = document.getElementById('privacyErr6563585000001094070');
                        if (privacyTool != undefined && privacyTool.checked && privacyErr != undefined) {
                          privacyErr.style.visibility = 'hidden';
                          privacyTool.ariaInvalid = 'false';
                        }
                      }
                      function validateEmail6563585000001094070() {
                        var form = document.forms['WebToLeads6563585000001094070'];
                        var emailFld = form.querySelectorAll('[data-ftype=email], [type=email]');
                        var i;
                        for (i = 0; i < emailFld.length; i++) {
                          var emailVal = emailFld[i].value;
                          if ((emailVal.replace(/^\\s+|\\s+$/g, '')).length != 0) {
                            var atpos = emailVal.indexOf('@');
                            var dotpos = emailVal.lastIndexOf('.');
                            if (atpos < 1 || dotpos < atpos + 2 || dotpos + 2 >= emailVal.length) {
                              alert('Please enter a valid email address. ');
                              emailFld[i].focus();
                              return false;
                            }
                          }
                        }
                        return true;
                      }
                      function checkMandatory6563585000001094070() {
                        var mndFileds = new Array('Last Name', 'Email');
                        var fldLangVal = new Array('Last\\x20Name', 'Email');
                        for (i = 0; i < mndFileds.length; i++) {
                          var fieldObj = document.forms['WebToLeads6563585000001094070'][mndFileds[i]];
                          if (fieldObj) {
                            if (((fieldObj.value).replace(/^\\s+|\\s+$/g, '')).length == 0) {
                              if (fieldObj.type == 'file') {
                                alert('Please select a file to upload.');
                                fieldObj.focus();
                                return false;
                              }
                              alert(fldLangVal[i] + ' cannot be empty.');
                              fieldObj.focus();
                              return false;
                            } else if (fieldObj.nodeName == 'SELECT') {
                              if (fieldObj.options[fieldObj.selectedIndex].value == '-None-') {
                                alert(fldLangVal[i] + ' cannot be none.');
                                fieldObj.focus();
                                return false;
                              }
                            } else if (fieldObj.type == 'checkbox') {
                              if (fieldObj.checked == false) {
                                alert('Please accept  ' + fldLangVal[i]);
                                fieldObj.focus();
                                return false;
                              }
                            }
                            try {
                              if (fieldObj.name == 'Last Name') {
                                name = fieldObj.value;
                              }
                            } catch (e) {}
                          }
                        }
                        if (!validateEmail6563585000001094070()) {
                          return false;
                        }
                        if (!privacyAlert6563585000001094070()) {
                          return false;
                        }
                        var urlparams = new URLSearchParams(window.location.search);
                        if (urlparams.has('service') && (urlparams.get('service') === 'smarturl')) {
                          var webform = document.getElementById('webform6563585000001094070');
                          var service = urlparams.get('service');
                          var smarturlfield = document.createElement('input');
                          smarturlfield.setAttribute('type', 'hidden');
                          smarturlfield.setAttribute('value', service);
                          smarturlfield.setAttribute('name', 'service');
                          webform.appendChild(smarturlfield);
                        }
                        document.querySelector('.crmWebToEntityForm .formsubmit').setAttribute('disabled', true);
                        return true;
                      }
                      if (typeof jQuery !== 'undefined') {
                        jQuery(document).ready(function() {
                          jQuery('#webform6563585000001094070').submit(function(e) {
                          var ismandatory = checkMandatory6563585000001094070();
                          e.preventDefault();
                          if (ismandatory) {
                            if (typeof _wfa_track != 'undefined' && _wfa_track.wfa_submit) {
                              _wfa_track.wfa_submit(e);
                            }
                            var formData = new FormData(this);
                            $.ajax({
                              url: 'https://crm.zoho.com/crm/WebToLeadForm',
                              type: 'POST',
                              data: formData,
                              cache: false,
                              contentType: false,
                              processData: false,
                              success: function(data) {
                                var splashinfodom = document.getElementById('wf_splash_info');
                                splashinfodom.innerText = data.actionvalue;
                                var splashdom = document.getElementById('wf_splash');
                                document.getElementById('webform6563585000001094070').reset.click();
                                splashdom.style.display = '';
                                setTimeout(function() {
                                  splashdom.style.display = 'none';
                                }, 5000);
                                document.querySelector('.crmWebToEntityForm .formsubmit').removeAttribute('disabled');
                              },
                              error: function(data) {
                                alert('an error occurred');
                              }
                            });
                          }
                        });
                      });
                      } else {
                        // Fallback: try again when jQuery loads
                        var checkJQuery = setInterval(function() {
                          if (typeof jQuery !== 'undefined') {
                            clearInterval(checkJQuery);
                            jQuery(document).ready(function() {
                              jQuery('#webform6563585000001094070').submit(function(e) {
                                var ismandatory = checkMandatory6563585000001094070();
                                e.preventDefault();
                                if (ismandatory) {
                                  if (typeof _wfa_track != 'undefined' && _wfa_track.wfa_submit) {
                                    _wfa_track.wfa_submit(e);
                                  }
                                  var formData = new FormData(this);
                                  jQuery.ajax({
                                    url: 'https://crm.zoho.com/crm/WebToLeadForm',
                                    type: 'POST',
                                    data: formData,
                                    cache: false,
                                    contentType: false,
                                    processData: false,
                                    success: function(data) {
                                      var splashinfodom = document.getElementById('wf_splash_info');
                                      splashinfodom.innerText = data.actionvalue;
                                      var splashdom = document.getElementById('wf_splash');
                                      document.getElementById('webform6563585000001094070').reset.click();
                                      splashdom.style.display = '';
                                      setTimeout(function() {
                                        splashdom.style.display = 'none';
                                      }, 5000);
                                      document.querySelector('.crmWebToEntityForm .formsubmit').removeAttribute('disabled');
                                    },
                                    error: function(data) {
                                      alert('an error occurred');
                                    }
                                  });
                                }
                              });
                            });
                          }
                        }, 100);
                      }
                      function tooltipShow6563585000001094070(el) {
                        var tooltip = el.nextElementSibling;
                        var tooltipDisplay = tooltip.style.display;
                        if (tooltipDisplay == 'none') {
                          var allTooltip = document.getElementsByClassName('zcwf_tooltip_over');
                          for (i = 0; i < allTooltip.length; i++) {
                            allTooltip[i].style.display = 'none';
                          }
                          tooltip.style.display = 'block';
                        } else {
                          tooltip.style.display = 'none';
                        }
                      }
                    `,
                  }}
                />
                <script
                  id="wf_anal"
                  src="https://crm.zohopublic.com/crm/WebFormAnalyticsServeServlet?rid=19760d4ac463c953e517ad3a0c0c1f43d54db9367a4bf5a186602508ffed3823fd85a5e3c503f6e946f4752ab7ca0082gid750dc219a52a2939230679d2248ac8854104d25fa099e62e683e88692cd04459gidbc6ea0766ff517990b4ece7906b96c359cae3c0b9d24cd0203ce7bea61c74cabgid1c802d131be5897088ea2d95136ce3468efbe854d0f337915a514c20d9978cb1&tw=3b111e8abe2b2958d2229c34c0d4a2d1335029521f5f0bc8b8b4b681c663eb37"
                  async
                />
              </form>
            </div>
          </div>
        </Headless.DialogPanel>
      </div>
    </Headless.Dialog>
  )
}

function CallToAction() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <div className="relative pt-20 pb-16 text-center sm:py-24">
        <hgroup>
          <Subheading>Get started</Subheading>
          <p className="mt-6 text-3xl font-medium tracking-tight text-gray-950 sm:text-5xl">
            Ready to enter the UAE market?
            <br />
            Let us coordinate your arrival.
          </p>
        </hgroup>
        <p className="mx-auto mt-6 max-w-xs text-sm/6 text-gray-500">
          Discreet, end-to-end support for founders and entities establishing a presence in the United Arab Emirates.
        </p>
        <div className="mt-6">
          <Button className="w-full sm:w-auto" onClick={() => setIsModalOpen(true)}>
            Book an Intro Call
          </Button>
        </div>
      </div>
      <ZohoFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
}

function SitemapHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="text-sm/6 font-medium text-gray-950/50">{children}</h3>
}

function SitemapLinks({ children }: { children: React.ReactNode }) {
  return <ul className="mt-6 space-y-4 text-sm/6">{children}</ul>
}

function SitemapLink(props: React.ComponentPropsWithoutRef<typeof Link>) {
  return (
    <li>
      <Link
        {...props}
        className="font-medium text-gray-950 data-hover:text-gray-950/75"
      />
    </li>
  )
}

function Sitemap() {
  return (
    <>
      <div>
        <SitemapHeading>Resources</SitemapHeading>
        <SitemapLinks>
          <SitemapLink href="/#services">Company Setup</SitemapLink>
          <SitemapLink href="/#services">Residency & Visas</SitemapLink>
          <SitemapLink href="/#services">Banking & Compliance</SitemapLink>
          <SitemapLink href="/#services">Relocation Support</SitemapLink>
        </SitemapLinks>
      </div>
      <div>
        <SitemapHeading>Company</SitemapHeading>
        <SitemapLinks>
          <SitemapLink href="/company">About</SitemapLink>
          <SitemapLink href="#contact">Contact</SitemapLink>
        </SitemapLinks>
      </div>
      <div>
        <SitemapHeading>Legal</SitemapHeading>
        <SitemapLinks>
          <SitemapLink href="#">Terms of service</SitemapLink>
          <SitemapLink href="#">Privacy policy</SitemapLink>
        </SitemapLinks>
      </div>
    </>
  )
}

function SocialIconX(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" {...props}>
      <path d="M12.6 0h2.454l-5.36 6.778L16 16h-4.937l-3.867-5.594L2.771 16H.316l5.733-7.25L0 0h5.063l3.495 5.114L12.6 0zm-.86 14.376h1.36L4.323 1.539H2.865l8.875 12.837z" />
    </svg>
  )
}

function SocialIconFacebook(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16 8.05C16 3.603 12.418 0 8 0S0 3.604 0 8.05c0 4.016 2.926 7.346 6.75 7.95v-5.624H4.718V8.05H6.75V6.276c0-2.017 1.194-3.131 3.022-3.131.875 0 1.79.157 1.79.157v1.98h-1.008c-.994 0-1.304.62-1.304 1.257v1.51h2.219l-.355 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.95z"
      />
    </svg>
  )
}

function SocialIconLinkedIn(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" {...props}>
      <path d="M14.82 0H1.18A1.169 1.169 0 000 1.154v13.694A1.168 1.168 0 001.18 16h13.64A1.17 1.17 0 0016 14.845V1.15A1.171 1.171 0 0014.82 0zM4.744 13.64H2.369V5.996h2.375v7.644zm-1.18-8.684a1.377 1.377 0 11.52-.106 1.377 1.377 0 01-.527.103l.007.003zm10.075 8.683h-2.375V9.921c0-.885-.015-2.025-1.234-2.025-1.218 0-1.425.966-1.425 1.968v3.775H6.233V5.997H8.51v1.05h.032c.317-.601 1.09-1.235 2.246-1.235 2.405-.005 2.851 1.578 2.851 3.63v4.197z" />
    </svg>
  )
}

function ContactInfo() {
  return (
    <div className="text-sm/6 text-gray-950">
      <p className="font-medium">Email:</p>
      <Link
        href="mailto:info@amara-arabia.com"
        className="text-gray-950 data-hover:text-gray-950/75"
      >
        info@amara-arabia.com
      </Link>
    </div>
  )
}

function Copyright() {
  return (
    <div className="text-sm/6 text-gray-950 max-w-lg">
      <p className="mb-2">
     
      </p>
      <p className="mb-2 text-xs text-gray-600">
        We coordinate licensed third-party specialists. We do not provide legal, tax, financial, or immigration advice; we facilitate access.
        Amara is operated by Johansen Holdings Limited, Masdar Free Zone, Abu Dhabi, United Arab Emirates. License MC 14076.
      </p>
      <p>&copy; {new Date().getFullYear()} Johansen Holdings Limited. All rights reserved.</p>
    </div>
  )
}

export function Footer() {
  return (
    <footer>
      <Gradient className="relative">
        <div className="absolute inset-2 rounded-4xl bg-white/80" />
        <Container>
          <CallToAction />
          <PlusGrid className="pb-16">
            <PlusGridRow>
              <div className="grid grid-cols-2 gap-y-10 pb-6 lg:grid-cols-6 lg:gap-8">
                <div className="col-span-2 flex">
                  <PlusGridItem className="pt-6 lg:pb-6">
                    <Icon className="h-24" />
                  </PlusGridItem>
                </div>
                <div className="col-span-2 grid grid-cols-2 gap-x-8 gap-y-12 lg:col-span-4 lg:grid-cols-subgrid lg:pt-6">
                  <Sitemap />
                </div>
              </div>
            </PlusGridRow>
            <PlusGridRow className="flex justify-between">
              <div>
                <PlusGridItem className="py-3">
                  <Copyright />
                </PlusGridItem>
              </div>
              <div className="flex">
                <PlusGridItem className="flex items-center gap-8 py-3">
                  <ContactInfo />
                </PlusGridItem>
              </div>
            </PlusGridRow>
          </PlusGrid>
        </Container>
      </Gradient>
    </footer>
  )
}
