/**
 * @description Lógica avanzada para el formulario de Casos en D365 Customer Service
 * @author Yonti Testa
 */
namespace D365Automation {
  export class CaseForm {
    // Este evento se ejecuta al cargar el formulario
    public static async onLoad(executionContext: any): Promise<void> {
      const formContext = executionContext.getFormContext();

      // 1. Ejemplo de validación externa usando el Middleware de Docker
      await this.validateCustomerStatus(formContext);

      console.log("D365 Automation Loaded - Middleware Connected");
    }

    private static async validateCustomerStatus(
      formContext: any,
    ): Promise<void> {
      const customerField = formContext.getAttribute("customerid").getValue();

      if (customerField) {
        try {
          // Llamada a nuestro servidor Dockerizado (simulado para el ejemplo)
          const response = await fetch(
            "http://localhost:3000/validate-customer",
          );
          const data = await response.json();

          if (data.status === "VIP") {
            formContext.ui.setFormNotification(
              "Cliente VIP detectado. Priorizar según SLA nivel 1.",
              "INFO",
              "vip_notify",
            );
          }
        } catch (error) {
          console.error(
            "Error conectando con el Middleware Dockerizado",
            error,
          );
        }
      }
    }
  }
}
