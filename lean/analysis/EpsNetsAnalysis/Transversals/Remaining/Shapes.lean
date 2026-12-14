module

public import EpsNetsAnalysis.Transversals.Remaining.Support
public import EpsNetsAnalysis.Transversals.Shallow.Lifts

@[expose] public section
namespace EpsNets3D.Transversals.Ratios
open Finset Shallow
open scoped Classical
noncomputable section

abbrev E := ContinuousAxisEllipse2 ℝ
abbrev Site := ℝ × ℝ

def aspect (C : E) := Real.sqrt (C.bt/C.al)

theorem aspect_pos (C : E) : 0 < aspect C :=
  Real.sqrt_pos.mpr (div_pos C.bt_pos C.al_pos)

def power (C : E) (p : Site) :=
  C.al*(p.1-C.cx)^2 + C.bt*(p.2-C.cy)^2

abbrev Query (S : Finset ℝ) := {C : E // aspect C ∈ S} × Bool

def contains {S : Finset ℝ} (Q : Query S) (p : Site) :=
  if Q.2 then power Q.1.val p ≤ Q.1.val.rSq else power Q.1.val p < Q.1.val.rSq

theorem open_case {S : Finset ℝ} (C : E) (h : aspect C ∈ S) (p : Site) :
    contains (S:=S) (⟨C,h⟩,false) p ↔ C.contains p := by
  simp [contains,power,ContinuousAxisEllipse2.contains,sq]

variable {I : Type} [Fintype I] {S : Finset ℝ} {P : I → Site} {T : Finset I}

def height (P : I → Site) (r : ℝ) := fun i => (P i).1^2 + r^2*(P i).2^2

def Shape (P : I → Site) (r : ℝ) (T : Finset I) :=
  ∃ a b c : ℝ, ∀ i, if i ∈ T then height P r i < a*(P i).1 + b*(P i).2 + c
    else a*(P i).1 + b*(P i).2 + c < height P r i

def traced (P : I → Site) (Q : Query S) := univ.filter fun i => contains Q (P i)

-- 对有限样本先把开或闭边界化为严格符号，再除以正的横向系数。
theorem shape (P : I → Site) (Q : Query S) : Shape P (aspect Q.1.val) (traced P Q) := by
  let C := Q.1.val
  let f := fun i => C.rSq - power C (P i)
  obtain ⟨l,hl,small⟩ := margin f
  let d := if Q.2 then l else -l
  have ds : -l ≤ d ∧ d ≤ l := by unfold d; split <;> constructor <;> linarith
  have strict (i) : if i ∈ traced P Q then 0 < f i+d else f i+d < 0 := by
    have mem : i ∈ traced P Q ↔ if Q.2 then 0 ≤ f i else 0 < f i := by
      rw [traced,mem_filter]
      simp [contains,f,C,sub_nonneg,sub_pos]
    simp only [mem]
    rcases lt_trichotomy (f i) 0 with e|e|e
    · have k := small i e.ne
      rw [abs_of_neg e] at k
      split_ifs <;> linarith
    · simp only [e,d]
      split_ifs <;> linarith
    · have k := small i e.ne'
      rw [abs_of_pos e] at k
      split_ifs <;> linarith
  have ratio : aspect C ^ 2 = C.bt/C.al :=
    Real.sq_sqrt (div_pos C.bt_pos C.al_pos).le
  let a := 2*C.cx
  let b := 2*(C.bt/C.al)*C.cy
  let c := (C.rSq+d)/C.al-C.cx^2-(C.bt/C.al)*C.cy^2
  refine ⟨a,b,c,?_⟩
  intro i
  have eq : a*(P i).1+b*(P i).2+c-height P (aspect C) i = (f i+d)/C.al := by
    unfold height
    rw [ratio]
    unfold a b c f power
    have pos := C.al_pos
    field_simp
    ring
  change if i ∈ traced P Q then height P (aspect C) i < _ else _ < height P (aspect C) i
  have g := strict i
  split_ifs at g ⊢
  · exact sub_pos.mp (eq.symm ▸ div_pos g C.al_pos)
  · exact sub_neg.mp (eq.symm ▸ div_neg_of_neg_of_pos g C.al_pos)

def features (P : I → Site) (i : I) : Test 4 :=
  SampleBound.functional5 (P i).1 (P i).2 ((P i).1^2) ((P i).2^2) 1

omit [Fintype I] in
theorem linearize {r : ℝ} (g : Shape P r T) : Strict (features P) T := by
  obtain ⟨a,b,c,h⟩ := g
  refine ⟨![a,b,-1,-r^2,c],?_⟩
  intro i
  have v := h i
  by_cases w : i ∈ T <;>
    simp [sgn,w,height,features,SampleBound.functional5] at v ⊢ <;> linarith

end
end EpsNets3D.Transversals.Ratios
