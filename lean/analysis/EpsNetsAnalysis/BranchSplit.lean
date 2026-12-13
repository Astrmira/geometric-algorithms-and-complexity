/-
  Place two small copies along two skew lines. For the old lower
  facets and prescribed pairs a strict comparison excludes the
  opposite copy. A new cross facet uses the two tangent equations.
-/
module
public import EpsNetsAnalysis.BranchLift

@[expose] public section
namespace EpsNets3D.Branch
noncomputable section
open Filter Topology Matrix
open scoped Classical

structure Split where
  y : ℝ
  z : ℝ
  v : ℝ
  w : ℝ

namespace Split

def X (_g : Split) (s : Bool) : ℝ := if s then 1 else 0
def Y (g : Split) (s : Bool) : ℝ := if s then g.y else 0
def Z (g : Split) (s : Bool) : ℝ := if s then g.z else 0
def U (g : Split) (s : Bool) : ℝ := if s then g.v else 0
def V (g : Split) (s : Bool) : ℝ := if s then g.w else 0

def put (g : Split) (h : ℝ) (s : Bool) (p : Site) : Site :=
  ⟨g.X s + h*p.x, g.Y s + h*p.x*g.U s + h^2*p.y,
                   g.Z s + h*p.x*g.V s + h^2*p.z⟩

def room (g : Split) (c : Vec) : Prop :=
  g.y*c 2 + g.z*c 3 < 1 ∧ (g.v-g.y)*c 2 + (g.w-g.z)*c 3 < 1

def slope (g : Split) (s : Bool) (h : ℝ) (c : Vec) :=
  2*g.X s - g.U s*c 2 - g.V s*c 3 + h*c 1

def shift (g : Split) (s : Bool) (h : ℝ) (c : Vec) : Vec :=
  ![(g.X s)^2 - g.X s*g.slope s h c - g.Y s*c 2 - g.Z s*c 3 + h^2*c 0,
    g.slope s h c,c 2,c 3]

lemma gap_shift (g : Split) (s : Bool) (h : ℝ) (p : Site) (c : Vec) :
    gap (g.shift s h c) (g.put h s p) = h^2 * gap c p := by
  simp [gap,ev,put,shift,slope]
  ring

lemma opposite {g : Split} {c : Vec} (hc : g.room c) (s t : Bool) (hne : s ≠ t)
    (p : Site) : ∀ᶠ h in 𝓝 (0 : ℝ), 0 < gap (g.shift s h c) (g.put h t p) := by
  have h₀ : 0 < gap (g.shift s 0 c) (g.put 0 t p) := by
    rcases hc with ⟨h₁,h₂⟩
    cases s <;> cases t <;> simp [gap,ev,shift,slope,put,X,Y,Z,U,V] at * <;> linarith
  have hm : Continuous (fun h => gap (g.shift s h c) (g.put h t p)) := by
    simp [gap,ev,shift,slope,put]
    fun_prop
  exact continuousAt_const.eventually_lt hm.continuousAt h₀

variable {ι : Type}

def both (g : Split) (P : ι → Site) (h : ℝ) (i : Bool × ι) :=
  g.put h i.1 (P i.2)

lemma reg_shift {P : ι → Site} {q : Quad ι} (hq : Regular P q) (g : Split)
    (s : Bool) {h : ℝ} (hh : 0 < h) :
    Regular (g.both P h) (fun j => (s,q j)) := by
  intro c hzero
  let d : Vec := ![c 0+g.X s*c 1+g.Y s*c 2+g.Z s*c 3,
    h*(c 1+g.U s*c 2+g.V s*c 3),h^2*c 2,h^2*c 3]
  have he : d = 0 := by
    apply hq
    intro j
    have hf := hzero j
    simp [d,ev]
    simp [both,put,ev] at hf
    linear_combination hf
  have h₂ : c 2 = 0 := (mul_eq_zero.mp
    (show h^2*c 2 = 0 from congrFun he 2)).resolve_left (pow_ne_zero _ hh.ne')
  have h₃ : c 3 = 0 := (mul_eq_zero.mp
    (show h^2*c 3 = 0 from congrFun he 3)).resolve_left (pow_ne_zero _ hh.ne')
  have h₁ : c 1 = 0 := by simpa [d,h₂,h₃,hh.ne'] using congrFun he 1
  have h₀ : c 0 = 0 := by simpa [d,h₁,h₂,h₃] using congrFun he 0
  funext j
  fin_cases j <;> assumption

variable [Fintype ι] {P : ι → Site} {g : Split} {T : Finset ℝ}

lemma opposite_all {c : Vec} (hc : g.room c) (P : ι → Site) (s : Bool) :
    ∀ᶠ h in 𝓝 (0 : ℝ), ∀ i, s ≠ i.1 →
      0 < gap (g.shift s h c) (g.both P h i) := by
  apply (all_near _).mpr
  intro i
  by_cases hn : s = i.1
  · exact Eventually.of_forall fun _ h => False.elim (h hn)
  · exact (opposite hc _ _ hn (P i.2)).mono fun _ h _ => h

lemma old_facet {q : Quad ι} (hr : Regular P q) {c : Vec}
    (hc : Safe T c) (hb : Boundary P q c) (hv : g.room c) (s : Bool) :
    ∀ᶠ h in 𝓝[>] (0 : ℝ), Facet (g.both P h) T (fun j => (s,q j)) := by
  have hp : ∀ᶠ h in 𝓝[>] (0 : ℝ), 0 < h := self_mem_nhdsWithin
  filter_upwards [hp,(opposite_all hv P s).filter_mono nhdsWithin_le_nhds] with h hh ho
  refine ⟨reg_shift hr g s hh,g.shift s h c,?_,?_,?_⟩
  · intro t ht
    simpa [Below,shift] using hc t ht
  · intro j
    rw [both,gap_shift,hb.1,mul_zero]
  · rintro ⟨t,i⟩ hi
    by_cases ht : s = t
    · subst t
      have hn : i ∉ Set.range q := by
        rintro ⟨j,rfl⟩
        exact hi ⟨j,rfl⟩
      rw [both,gap_shift]
      exact mul_pos (sq_pos_of_pos hh) (hb.2 i hn)
    · exact ho _ ht

lemma old_edge {a b : ι} {t : ℝ} (he : Edge P a b t)
    (hv : g.room (par t)) (s : Bool) :
    ∀ᶠ h in 𝓝[>] (0 : ℝ), Edge (g.both P h) (s,a) (s,b) t := by
  obtain ⟨hn,c,h₂,h₃,ha,hb,hs⟩ := he
  have hv' : g.room c := by simpa [room,h₂,h₃,par] using hv
  have hp : ∀ᶠ h in 𝓝[>] (0 : ℝ), 0 < h := self_mem_nhdsWithin
  filter_upwards [hp,(opposite_all hv' P s).filter_mono nhdsWithin_le_nhds] with h hh ho
  refine ⟨?_,g.shift s h c,h₂,h₃,?_,?_,?_⟩
  · simpa [both,put,hh.ne'] using hn
  · rw [both,gap_shift,ha,mul_zero]
  · rw [both,gap_shift,hb,mul_zero]
  · rintro ⟨r,i⟩ hia hib
    by_cases ht : s = r
    · subst r
      rw [both,gap_shift]
      exact mul_pos (sq_pos_of_pos hh) (hs i
        (fun h => hia (by rw [h])) (fun h => hib (by rw [h])))
    · exact ho _ ht

lemma both_inj (hx : Function.Injective (fun i => (P i).x)) (g : Split) :
    ∀ᶠ h in 𝓝[>] (0 : ℝ), Function.Injective (fun i => (g.both P h i).x) := by
  have hp : ∀ᶠ h in 𝓝[>] (0 : ℝ), 0 < h := self_mem_nhdsWithin
  suffices ∀ᶠ h in 𝓝[>] (0 : ℝ), ∀ i j : Bool × ι,
      (g.both P h i).x = (g.both P h j).x → i = j from
    this.mono fun _ h _ _ => h _ _
  apply (all_near _).mpr
  intro i
  apply (all_near _).mpr
  intro j
  by_cases he : i.1 = j.1
  · filter_upwards [hp] with h hh
    intro hn
    have hi := hx (show (P i.2).x = (P j.2).x from by
      simpa [both,put,he,hh.ne'] using hn)
    exact Prod.ext he hi
  have hc : Continuous (fun h => (g.both P h i).x - (g.both P h j).x) := by
    simp [both,put]
    fun_prop
  have hn : (g.both P 0 i).x - (g.both P 0 j).x ≠ 0 := by
    simp [both,put,X]
    cases h₁ : i.1 <;> cases h₂ : j.1 <;> simp_all
  filter_upwards [(hc.continuousAt.eventually_ne hn).filter_mono nhdsWithin_le_nhds]
    with h hd
  exact fun hv => False.elim (hd (sub_eq_zero.mpr hv))

end Split

end
end EpsNets3D.Branch
