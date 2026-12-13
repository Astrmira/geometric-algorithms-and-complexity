module

public import EpsNetsAnalysis.Transversals.Hyperbolic.Model
public import EpsNetsAnalysis.Transversals.Navigation.Dense

@[expose] public section

namespace EpsNets3D.Transversals.Hyp
noncomputable section
open scoped Classical
open Finset


open Nav Filter Topology
variable {I J K H : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  {x y z : I → H} {u v w : H} {r s m a b : ℝ} {d n : ℕ}

def RationalForm (A : ℝ × Space d) := (∃ q : ℚ,(q:ℝ) = A.1) ∧ Rational A.2

structure Configuration (f : I → ℝ × Space d) : Prop where
  form : ∀ i, Surface (f i)
  distinct : Function.Injective f
  away : ∀ i,f i ≠ source _
  rational : ∀ i,RationalForm (f i)

theorem rational_norm {u : Space d} (h : Rational u) : ∃ q : ℚ,(q:ℝ) = ‖u‖^2 := by
  choose f g using h
  refine ⟨∑ i,f i*f i,?_⟩
  rw [←real_inner_self_eq_norm_sq,inner_sum]
  push_cast
  simp [g]

theorem rational_lift {u : Space d} (h : Rational u) : RationalForm (lift u) := by
  obtain ⟨z,a⟩ := rational_norm h
  refine ⟨⟨(1+z)/(1-z),by simp [lift,a]⟩,?_⟩
  intro i
  obtain ⟨q,b⟩ := h i
  exact ⟨2/(1-z)*q,by simp [lift,a,b]⟩

theorem away (e : disk u) (h : u ≠ 0) : lift u ≠ source H := by
  intro g
  apply h
  rw [←e.inv_lift,g]
  simp [source,inverse]

theorem config {x : I → Space d} (h : inside x) (t : Function.Injective x)
    (e : ∀ i,Rational (x i)) : Configuration (lift ∘ x) := by
  refine ⟨fun i => (h i).1.surface,?_,fun i => away (h i).1 (h i).2,
    fun i => rational_lift (e i)⟩
  intro i j u
  apply t
  exact (h i).1.inv_lift.symm.trans ((congrArg inverse u).trans (h j).1.inv_lift)

theorem times (v : ℚ) {u : Space d} (e : Rational u) : Rational ((v:ℝ) • u) := by
  intro i
  obtain ⟨z,b⟩ := e i
  exact ⟨v*z,by simp [b]⟩

theorem positive_rational {P : ℝ → Prop} (e : ∀ᶠ z in 𝓝 (0:ℝ), P z) :
    ∃ q : ℚ, 0 < (q:ℝ) ∧ P (q:ℝ) := by
  obtain ⟨δ,a,h⟩ := Metric.eventually_nhds_iff.mp e
  obtain ⟨q,v,g⟩ := exists_rat_btwn a
  exact ⟨q,v,h (by rw [Real.dist_eq,sub_zero,abs_of_pos v];exact g)⟩

theorem scaled_hit (u v : H) :
    ∀ᶠ δ : ℝ in 𝓝 0, 0 < δ → (hit (δ • u) (δ • v) ↔ edge u v) := by
  have e (δ : ℝ) (g : 0 < δ) :
      hit (δ • u) (δ • v) ↔ 0 < 2*inner ℝ u v - ‖u‖^2*(1+δ^2*‖v‖^2) := by
    rw [hit,cost,real_inner_smul_left,real_inner_smul_right,norm_smul,norm_smul,
      Real.norm_eq_abs,abs_of_pos g,mul_pow,mul_pow]
    nth_rw 2 [←mul_pos_iff_of_pos_left (sq_pos_of_pos g)]
    ring_nf
  by_cases h : edge u v
  · have l : ContinuousAt (fun z : ℝ => 2*inner ℝ u v-‖u‖^2*(1+z^2*‖v‖^2)) 0 := by fun_prop
    have t := continuousAt_const.eventually_lt l (show 0 < _ from by simpa [sub_pos,edge] using h)
    filter_upwards [t] with δ k g
    exact (e δ g).trans (iff_of_true k h)
  refine Eventually.of_forall (fun δ g => (e δ g).trans (iff_of_false ?_ h))
  unfold edge at h
  nlinarith [mul_nonneg (sq_nonneg ‖u‖) (mul_nonneg (sq_nonneg δ) (sq_nonneg ‖v‖))]

theorem scaling [Fintype I] (h : Valid x) :
    ∃ q : ℚ, 0 < (q:ℝ) ∧ inside (fun i => (q:ℝ) • x i) ∧
      relation (fun i => (q:ℝ) • x i) = Eucl x := by
  have d : ∀ᶠ z in 𝓝 (0:ℝ), ∀ i,disk (z • x i) := by
    apply eventually_all.mpr
    intro i
    have c : ContinuousAt (fun z : ℝ => ‖z • x i‖) 0 :=
      (continuousAt_id.smul continuousAt_const).norm
    exact c.eventually_lt continuousAt_const (by simp)
  have a := eventually_all.mpr (fun i => eventually_all.mpr fun j => scaled_hit (x i) (x j))
  obtain ⟨q,g,v,s⟩ := positive_rational (d.and a)
  exact ⟨q,g,fun i => ⟨v i,smul_ne_zero g.ne' (h i)⟩,
    funext fun i => funext fun j => propext (s i j g)⟩

theorem transfer [Fintype I] {x : I → Space d} (h : Valid x) (g : Function.Injective x)
    (t : ∀ i,Rational (x i)) :
    ∃ f : I → ℝ × Space d, Configuration f ∧ compare (source _) f = Eucl x := by
  obtain ⟨q,v,u,e⟩ := scaling h
  refine ⟨_,config u ?_ (fun i => times q (t i)),(matrix fun i => (u i).1).trans e⟩
  intro i j b
  apply g
  exact smul_right_injective _ v.ne' b

end
end EpsNets3D.Transversals.Hyp
