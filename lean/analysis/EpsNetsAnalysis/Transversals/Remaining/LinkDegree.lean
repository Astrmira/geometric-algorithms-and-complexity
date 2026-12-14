module

public import EpsNetsAnalysis.Transversals.Remaining.LinkSystem

@[expose] public section
namespace EpsNets3D.Transversals.LongGap
open Finset
open scoped Classical
noncomputable section

variable {g : ℕ} {V E T : Type} [Fintype V] [Fintype E]
variable (G : Cubic V E) (D : Bundle E T g)

theorem link_mass (e : E) (f : Column V E T g → ℕ) :
    ∑ l, ∑ a, f (stripe G D e l a) = (f (source (G.left e)) + f (source (G.right e))) +
      3*(∑ i, f (lane e i)) + ∑ q, f (plug D e q) := by
  rw [Fintype.sum_sum_type,Fintype.sum_sum_type (α₁:=Fin (2*g+1)) (α₂:=Fin (2*g) × Bool),
    Fintype.sum_prod_type]
  simp only [slots,Fintype.sum_bool]
  change (∑ j, (f (front (source (G.left e)) (lane e) j) +
    (f (back (source (G.right e)) (lane e) j) + f (plug D e (.inl j))))) +
    (∑ i, (f (lane e i) + (f (plug D e (.inr (i,true))) + f (plug D e (.inr (i,false)))))) = _
  simp only [sum_add_distrib,front_sum,back_sum]
  omega

variable [Fintype T]

theorem count_ports (f : T → CellV g → ℕ) :
    ∑ e, ∑ q, f (D (e,q)).1 (port g (D (e,q)).2) =
      ∑ t, ∑ i, f t (port g i) := by
  have e := Equiv.sum_comp D (fun z => f z.1 (port g z.2))
  rwa [Fintype.sum_prod_type,Fintype.sum_prod_type] at e

theorem bound_mass (f : Column V E T g → ℕ) :
    ∑ e, ∑ l, ∑ a, f (stripe G D e l a) = 3 * (∑ v, f (source v)) +
      3 * (∑ e, ∑ i, f (lane e i)) + ∑ t, ∑ i, f (group t (port g i)) := by
  simp_rw [link_mass]
  rw [sum_add_distrib,sum_add_distrib,G.law (fun v => f (source v)),← mul_sum]
  exact congrArg (_ + ·) (count_ports D (fun t v => f (group t v)))

theorem complete_mass : Regular (matrix G D) := by
  intro f
  have w := sum_congr (rfl : (univ : Finset T)=univ) fun t _ =>
    cell_mass (g:=g) (fun v => f (group t v))
  rw [sum_add_distrib,← mul_sum] at w
  rw [Fintype.sum_sum_type,Fintype.sum_sum_type (f:=f),
    Fintype.sum_sum_type (α₁:=E × Fin (2*g))]
  simp only [Fintype.sum_prod_type,matrix]
  have u := bound_mass G D f
  unfold source lane group at *
  omega

end
end EpsNets3D.Transversals.LongGap
