module

public import EpsNetsAnalysis.Transversals.Polyhedral.Avoid

@[expose] public section

namespace EpsNets3D.Transversals.Polyhedral
noncomputable section
open scoped Classical
open Finset

open Filter Topology Module
variable {E F I J : Type} [AddCommGroup E] [Module ℝ E] [AddCommGroup F] [Module ℝ F]

variable {P : I → Form E} {s u : Finset I} {i : I} {x y c : E} {d : ℕ}


/-- 给定有限个标号上的数值，可用同一个向量插值。 -/
def Fit (P : I → Form E) (s : Finset I) :=
  ∀ f : I → ℝ,∃ x : E,∀ i ∈ s,P i x=f i

theorem Fit.mono (w : Fit P s) (a : u ⊆ s) : Fit P u := by
  intro f
  obtain ⟨x,h⟩ := w f
  exact ⟨x,fun _ t => h _ (a t)⟩

def Spread (P : I → Form E) (d : ℕ) := ∀ s : Finset I,s.card ≤ d → Fit P s

def readings (P : I → Form E) (s : Finset I) : Submodule ℝ (I → ℝ) where
  carrier := {f | ∃ x,∀ i ∈ s,P i x=f i}
  zero_mem' := ⟨0,by simp⟩
  add_mem' := by
    rintro f g ⟨x,h⟩ ⟨y,w⟩
    exact ⟨x+y,fun i e => by rw [map_add,h i e,w i e,Pi.add_apply]⟩
  smul_mem' := by
    rintro a f ⟨x,h⟩
    exact ⟨a • x,fun i e => by rw [map_smul,h i e,Pi.smul_apply]⟩

def extra (P : I → Form E) (z : I → ℝ) (i : I) : Form (E × ℝ) :=
  (P i).comp (LinearMap.fst _ _ _) + z i • LinearMap.snd _ _ _

theorem add_coord {z : I → ℝ} (p : Fit P (s.erase i))
    (g : z ∈ readings P s → Fit P s) : Fit (extra P z) s := by
  intro f
  by_cases h : z ∈ readings P s
  · obtain ⟨x,v⟩ := g h f
    exact ⟨(x,0),fun j e => by simp [extra,v j e]⟩
  obtain ⟨x,u⟩ := p f
  obtain ⟨y,v⟩ := p z
  have a : z i-P i y ≠ 0 := by
    intro w
    refine h ⟨y,fun j e => ?_⟩
    by_cases b : j=i
    · exact b.symm ▸ (sub_eq_zero.mp w).symm
    exact v j (mem_erase.mpr ⟨b,e⟩)
  let t := (f i-P i x)/(z i-P i y)
  refine ⟨(x-t • y,t),fun j e => ?_⟩
  change P j (x-t • y)+z j*t=f j
  rw [map_sub,map_smul,smul_eq_mul]
  by_cases b : j=i
  · subst j
    have r : t*(z i-P i y)=f i-P i x := div_mul_cancel₀ _ a
    linarith only [r]
  have r := mem_erase.mpr ⟨b,e⟩
  rw [u j r,v j r]
  ring

theorem augment [Fintype I] (p : Spread P d) :
    ∃ z,Spread (extra P z) (d+1) := by
  obtain ⟨z,_,w⟩ := avoid ⊤ (readings P)
  refine ⟨z,fun s m => ?_⟩
  by_cases h : s.Nonempty
  · obtain ⟨i,t⟩ := h
    have r : (s.erase i).card ≤ d := by have := card_erase_add_one t;omega
    exact add_coord (p _ r) (fun g f => w s g (Submodule.mem_top : f ∈ ⊤))
  exact fun f => ⟨0,fun i e => (h ⟨i,e⟩).elim⟩

def evaluate (P : I → Form E) (s : Finset I) : E →ₗ[ℝ] (s → ℝ) :=
  LinearMap.pi fun i => P i.val

theorem fit_iff : Fit P s ↔ Function.Surjective (evaluate P s) := by
  constructor
  · intro h y
    obtain ⟨x,e⟩ := h (fun i => if g : i ∈ s then y ⟨i,g⟩ else 0)
    exact ⟨x,funext fun i => (e i i.property).trans (dite_eq_left i.property)⟩
  intro h y
  obtain ⟨x,e⟩ := h (fun i => y i)
  exact ⟨x,fun i m => congrFun e ⟨i,m⟩⟩

end
end EpsNets3D.Transversals.Polyhedral
