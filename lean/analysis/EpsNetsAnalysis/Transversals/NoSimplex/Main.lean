module

public import EpsNetsAnalysis.Transversals.NoSimplex.Coordinates
public import EpsNetsAnalysis.Transversals.NoSimplex.Ratio

@[expose] public section

namespace EpsNets3D.Transversals.NoSimplex
noncomputable section
open scoped Classical
open Finset

open Polyhedral Copies LiftFive Module
variable {I : Type} {d r : ℕ} {P : I → Form (Space r)} {ε : ℝ}


/-- 标准实坐标下，刻面是有限点集上按包含关系极大的真支撑接触集。 -/
def Support (X : I → Pt d) (s : Finset I) :=
  (∃ i,i ∉ s) ∧ ∃ x : Eqn d,∀ i,0 ≤ cost (X i) x ∧ (cost (X i) x=0 ↔ i ∈ s)

def Side (X : I → Pt d) (s : Finset I) :=
  Support X s ∧ ∀ t,Support X t → s ⊆ t → s=t

def Spanning (X : I → Pt d) :=
  ∀ x : Eqn d,(∀ i,cost (X i) x=0) → x=0

def Exposed (X : I → Pt d) :=
  ∀ i,∃ x : Eqn d,∀ j,j ≠ i → cost (X i) x < cost (X j) x

def Transversal (X : I → Pt d) (T : Finset I) :=
  ∀ s,Side X s → ∃ i ∈ s,i ∈ T

theorem standard (a : UnitAt P (origin r)) (b : Full P) (w : ∀ i,Vertex P i) :
    Function.Injective (coords ∘ P) ∧ Spanning (coords ∘ P) ∧ Exposed (coords ∘ P) := by
  have e : Exposed (coords ∘ P) := by
    intro i
    obtain ⟨x,f⟩ := w i
    obtain ⟨y,rfl⟩ := onto r x
    refine ⟨y,fun j h => ?_⟩
    rw [Function.comp_apply,Function.comp_apply,value _ (a i),value _ (a j)]
    exact f _ h
  refine ⟨?_,?_,e⟩
  · intro i j d
    by_contra h
    obtain ⟨x,u⟩ := e i
    exact (u j (Ne.symm h)).ne (congrArg (fun p => cost p x) d)
  intro x f
  apply one_one r
  rw [map_zero]
  exact b _ fun i => (value _ (a i) x).symm.trans (f i)

theorem support_iff (a : UnitAt P (origin r)) (s : Finset I) :
    Support (coords ∘ P) s ↔ ProperFace P s := by
  constructor
  · rintro ⟨e,x,h⟩
    simp only [Function.comp_apply] at h
    have w (i) : 0 ≤ P i (pack r x) ∧ (P i (pack r x)=0 ↔ i ∈ s) := by
      rw [← value _ (a i)];exact h i
    exact ⟨e,pack r x,fun i => (w i).1,fun i => (w i).2⟩
  rintro ⟨e,x,t⟩
  obtain ⟨y,rfl⟩ := onto r x
  exact ⟨e,y,fun i => by rw [Function.comp_apply,value _ (a i)];exact ⟨t.nonneg i,t.hit i⟩⟩

theorem side_iff [Fintype I] (a : UnitAt P (origin r)) (b : Full P) (s : Finset I) :
    Side (coords ∘ P) s ↔ Facet P s := by
  simp only [Side,facet_iff b,MaxFace,support_iff a]

/-- 对每个给定的维数和精度，得到无单纯形刻面且刻面横截比趋近一的实点集。 -/
theorem no_simplex (h : 6 ≤ d) (e : 0 < ε) :
    ∃ (I : Type) (_ : Fintype I) (X : I → Pt d),
      Function.Injective X ∧ Spanning X ∧ Exposed X ∧
      (∀ s,Side X s → d+1 ≤ s.card) ∧
      ∀ T,Transversal X T → (1-ε)*(Fintype.card I:ℝ) ≤ T.card := by
  obtain ⟨r,rfl⟩ : ∃ r,d=5+r := ⟨d-5,by omega⟩
  obtain ⟨I,f,P,a,b,w,g,j⟩ := homogeneous (r:=r) (by omega) e
  obtain ⟨m,l,x⟩ := standard a b w
  exact ⟨I,f,coords ∘ P,m,l,x,fun s h => g s ((side_iff a b s).mp h),
    fun T u => j T (fun s h => u s ((side_iff a b s).mpr h))⟩

end
end EpsNets3D.Transversals.NoSimplex
