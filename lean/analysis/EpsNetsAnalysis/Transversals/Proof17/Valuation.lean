module

public import EpsNetsAnalysis.Transversals.Proof17.Cone

@[expose] public section
namespace EpsNets3D.Transversals.Records.Fan
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

variable {V : Type} [AddCommGroup V] [Module ℝ V]
  {W Z : Submodule ℝ V} {U D : Set V}

def mass (W : Submodule ℝ V) (U : Set V) : ℝ :=
  if U.Nonempty then (-1:ℝ) ^ Module.finrank ℝ W else 0

theorem split_mass [FiniteDimensional ℝ V] (l : V →ₗ[ℝ] ℝ) (p : Patch W U) :
    mass (W ⊓ l.ker) {x ∈ U | l x = 0} +
    mass W {x ∈ U | 0 < l x} + mass W {x ∈ U | l x < 0} = mass W U := by
  simp only [mass, Set.nonempty_def, Set.mem_ofPred_eq]
  by_cases flat : W ≤ l.ker
  · have z (x) (h : x ∈ U) : l x = 0 := flat (p.sub h)
    have a : (∃ x ∈ U, l x = 0) ↔ ∃ x, x ∈ U :=
      ⟨fun ⟨x,h,_⟩ => ⟨x,h⟩,fun ⟨x,h⟩ => ⟨x,h,z x h⟩⟩
    have b : ¬∃ x ∈ U, 0 < l x := fun ⟨x,h,t⟩ => t.ne (z x h).symm
    have c : ¬∃ x ∈ U, l x < 0 := fun ⟨x,h,t⟩ => t.ne (z x h)
    rw [inf_eq_left.mpr flat];simp [a,b,c]
  by_cases h : ∃ x ∈ U, l x = 0
  · obtain ⟨a,b⟩ := p.sides l h flat
    have e : ∃ x, x ∈ U := ⟨h.choose,h.choose_spec.1⟩
    rw [ite_eq_left h,ite_eq_left a,ite_eq_left b,ite_eq_left e,← rank_drop l flat,pow_succ]
    ring
  rw [ite_eq_right h,zero_add]
  by_cases a : ∃ x ∈ U, 0 < l x
  · have b : ¬∃ x ∈ U, l x < 0 := fun t => h (p.cross l a t)
    have e : ∃ x, x ∈ U := ⟨a.choose,a.choose_spec.1⟩
    rw [ite_eq_left a,ite_eq_right b,ite_eq_left e,add_zero]
  have b : (∃ x ∈ U, l x < 0) ↔ ∃ x, x ∈ U := by
    refine ⟨fun ⟨x,w,_⟩ => ⟨x,w⟩,fun ⟨x,w⟩ => ⟨x,w,?_⟩⟩
    exact lt_of_le_of_ne (le_of_not_gt fun e => a ⟨x,w,e⟩) fun e => h ⟨x,w,e⟩
  simp only [ite_eq_right a,zero_add,b]

/-- 在每个非空胞腔选一个代表。对由给定线性式判定的集合，取值与代表选择无关。 -/
def weigh (W : Submodule ℝ V) (U : Set V) :
    List (V →ₗ[ℝ] ℝ) → (V → ℝ) →ₗ[ℝ] ℝ
  | [] => if h : U.Nonempty then
      ((-1:ℝ) ^ Module.finrank ℝ W) • (LinearMap.proj (R:=ℝ) (φ:=fun _ : V => ℝ) h.choose)
    else 0
  | l :: tail =>
      weigh (W ⊓ l.ker) {x ∈ U | l x = 0} tail +
      weigh W {x ∈ U | 0 < l x} tail + weigh W {x ∈ U | l x < 0} tail

def cells (L : List (V →ₗ[ℝ] ℝ)) := weigh ⊤ Set.univ L
def test (D : Set V) : V → ℝ := fun x => flag (x ∈ D)
def Agree (L : List (V →ₗ[ℝ] ℝ)) (x y : V) :=
  ∀ l ∈ L, (l x = 0 ↔ l y = 0) ∧ (0 < l x ↔ 0 < l y)

def Reads (L : List (V →ₗ[ℝ] ℝ)) (U D : Set V) :=
  ∀ ⦃x⦄, x ∈ U → ∀ ⦃y⦄, y ∈ U → Agree L x y → x ∈ D → y ∈ D

variable [FiniteDimensional ℝ V]

theorem value_aux (L : List (V →ₗ[ℝ] ℝ)) (p : Patch W U) (q : Patch Z D) (r : Reads L U D) :
    weigh W U L (test D) = mass (W ⊓ Z) (U ∩ D) := by
  induction L generalizing W U with
  | nil =>
    by_cases h : U.Nonempty
    · rw [weigh,dite_eq_left h,LinearMap.smul_apply,LinearMap.proj_apply,smul_eq_mul]
      by_cases k : (U ∩ D).Nonempty
      · obtain ⟨x,hx,dx⟩ := k
        have s : U ⊆ D := fun _ m => r hx m (by simp [Agree]) dx
        have f := p.span_le h (s.trans q.sub)
        rw [inf_eq_left.mpr f,mass,ite_eq_left (show (U ∩ D).Nonempty from ⟨x,hx,dx⟩)]
        simp [test,flag,s h.choose_spec]
      have d : h.choose ∉ D := fun u => k ⟨_,h.choose_spec,u⟩
      simp [mass,k,test,flag,d]
    have k : ¬ (U ∩ D).Nonempty := fun ⟨x,u,_⟩ => h ⟨x,u⟩
    simp [weigh,h,mass,k]
  | cons l tail ih =>
    have a : Reads tail {x ∈ U | l x = 0} D := by
      intro x e y f c
      apply r e.1 f.1
      intro j hj
      rcases List.mem_cons.mp hj with rfl | m
      · simp [e.2,f.2]
      exact c j m
    have b : Reads tail {x ∈ U | 0 < l x} D := by
      intro x e y f c
      apply r e.1 f.1
      intro j hj
      rcases List.mem_cons.mp hj with rfl | m
      · simp [e.2.ne',f.2.ne',e.2,f.2]
      exact c j m
    have d : Reads tail {x ∈ U | l x < 0} D := by
      intro x e y f c
      apply r e.1 f.1
      intro j hj
      rcases List.mem_cons.mp hj with rfl | m
      · simp [e.2.ne,f.2.ne,e.2.not_gt,f.2.not_gt]
      exact c j m
    rw [weigh,LinearMap.add_apply,LinearMap.add_apply,ih (p.plane l) a,
      ih (p.more l) b,ih (p.less l) d,inf_right_comm]
    have sw (f : V → Prop) : {x ∈ U | f x} ∩ D = {x ∈ U ∩ D | f x} := by
      ext; simp only [Set.mem_inter_iff,Set.mem_ofPred_eq,and_right_comm]
    rw [sw,sw,sw]
    exact split_mass l (p.both q)

theorem value (L : List (V →ₗ[ℝ] ℝ)) (q : Patch Z D) (r : Reads L Set.univ D) :
    cells L (test D) = mass Z D := by
  simpa [cells] using value_aux L (whole ⊤) q r

end
end EpsNets3D.Transversals.Records.Fan
